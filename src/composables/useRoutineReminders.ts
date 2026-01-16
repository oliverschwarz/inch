import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoutinesStore } from '@/stores/routines'
import type { Routine, Weekday } from '@/types/routine'

const POLL_INTERVAL_MS = 30000 // Check every 30 seconds
const DUE_WINDOW_MINUTES = 5 // Routine is "due now" within 5 minutes of scheduled time

interface DueEarlierInfo {
  routineId: string
  scheduledTime: string // HH:mm format
}

function getCurrentWeekday(): Weekday {
  const days: Weekday[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']
  return days[new Date().getDay()]
}

function getCurrentDayOfMonth(): number {
  return new Date().getDate()
}

function parseTime(timeStr: string): { hours: number; minutes: number } {
  const [hours, minutes] = timeStr.split(':').map(Number)
  return { hours, minutes }
}

function isRoutineDueNow(routine: Routine): boolean {
  if (routine.trigger.type !== 'time' || !routine.trigger.enabled) {
    return false
  }

  const trigger = routine.trigger
  const now = new Date()
  const currentWeekday = getCurrentWeekday()
  const currentDayOfMonth = getCurrentDayOfMonth()

  // Check if today matches the recurrence pattern
  let matchesToday = false

  if (trigger.recurrence === 'daily') {
    matchesToday = true
  } else if (trigger.recurrence === 'weekly' && trigger.weekdays) {
    matchesToday = trigger.weekdays.includes(currentWeekday)
  } else if (trigger.recurrence === 'monthly' && trigger.monthDay) {
    matchesToday = trigger.monthDay === currentDayOfMonth
  }

  if (!matchesToday) {
    return false
  }

  // Check if current time is within the due window
  const { hours: triggerHours, minutes: triggerMinutes } = parseTime(trigger.time)
  const triggerTime = new Date()
  triggerTime.setHours(triggerHours, triggerMinutes, 0, 0)

  const diffMs = now.getTime() - triggerTime.getTime()
  const diffMinutes = diffMs / (1000 * 60)

  // Due if we're within the window (from trigger time to trigger time + window)
  return diffMinutes >= 0 && diffMinutes <= DUE_WINDOW_MINUTES
}

function wasRoutineDueEarlierToday(routine: Routine, completions: { routineId: string; completedAt: string }[]): DueEarlierInfo | null {
  if (routine.trigger.type !== 'time' || !routine.trigger.enabled) {
    return null
  }

  const trigger = routine.trigger
  const now = new Date()
  const currentWeekday = getCurrentWeekday()
  const currentDayOfMonth = getCurrentDayOfMonth()

  // Check if today matches the recurrence pattern
  let matchesToday = false

  if (trigger.recurrence === 'daily') {
    matchesToday = true
  } else if (trigger.recurrence === 'weekly' && trigger.weekdays) {
    matchesToday = trigger.weekdays.includes(currentWeekday)
  } else if (trigger.recurrence === 'monthly' && trigger.monthDay) {
    matchesToday = trigger.monthDay === currentDayOfMonth
  }

  if (!matchesToday) {
    return null
  }

  // Check if current time is PAST the due window (earlier today)
  const { hours: triggerHours, minutes: triggerMinutes } = parseTime(trigger.time)
  const triggerTime = new Date()
  triggerTime.setHours(triggerHours, triggerMinutes, 0, 0)

  const diffMs = now.getTime() - triggerTime.getTime()
  const diffMinutes = diffMs / (1000 * 60)

  // Only "earlier today" if past the 5-minute window
  if (diffMinutes <= DUE_WINDOW_MINUTES) {
    return null
  }

  // Check if routine was completed today
  const todayStart = new Date()
  todayStart.setHours(0, 0, 0, 0)

  const completedToday = completions.some((c) => {
    if (c.routineId !== routine.id) return false
    const completedAt = new Date(c.completedAt)
    return completedAt >= todayStart
  })

  if (completedToday) {
    return null
  }

  return {
    routineId: routine.id,
    scheduledTime: trigger.time,
  }
}

export function useRoutineReminders() {
  const store = useRoutinesStore()
  const dueRoutineIds = ref<Set<string>>(new Set())
  const dueEarlierToday = ref<Map<string, DueEarlierInfo>>(new Map())
  let pollInterval: ReturnType<typeof setInterval> | null = null

  function checkRoutines() {
    const newDueIds = new Set<string>()
    const newDueEarlier = new Map<string, DueEarlierInfo>()

    for (const routine of store.routines) {
      if (isRoutineDueNow(routine)) {
        newDueIds.add(routine.id)
      } else {
        const earlierInfo = wasRoutineDueEarlierToday(routine, store.completions)
        if (earlierInfo) {
          newDueEarlier.set(routine.id, earlierInfo)
        }
      }
    }

    dueRoutineIds.value = newDueIds
    dueEarlierToday.value = newDueEarlier
  }

  function startPolling() {
    // Check immediately
    checkRoutines()

    // Then poll at interval
    if (!pollInterval) {
      pollInterval = setInterval(checkRoutines, POLL_INTERVAL_MS)
    }
  }

  function stopPolling() {
    if (pollInterval) {
      clearInterval(pollInterval)
      pollInterval = null
    }
  }

  function handleVisibilityChange() {
    if (document.visibilityState === 'visible') {
      startPolling()
    } else {
      stopPolling()
    }
  }

  onMounted(() => {
    // Start polling if tab is visible
    if (document.visibilityState === 'visible') {
      startPolling()
    }

    // Listen for visibility changes
    document.addEventListener('visibilitychange', handleVisibilityChange)
  })

  onUnmounted(() => {
    stopPolling()
    document.removeEventListener('visibilitychange', handleVisibilityChange)
  })

  const isRoutineDue = computed(() => {
    return (routineId: string) => dueRoutineIds.value.has(routineId)
  })

  const isRoutineDueEarlier = computed(() => {
    return (routineId: string) => dueEarlierToday.value.has(routineId)
  })

  const getEarlierDueTime = computed(() => {
    return (routineId: string) => dueEarlierToday.value.get(routineId)?.scheduledTime || null
  })

  const hasDueRoutines = computed(() => dueRoutineIds.value.size > 0)
  const hasDueEarlierRoutines = computed(() => dueEarlierToday.value.size > 0)

  // Routines grouped by status
  const dueNowRoutines = computed(() =>
    store.routines.filter((r) => dueRoutineIds.value.has(r.id))
  )

  const earlierTodayRoutines = computed(() =>
    store.routines.filter((r) => dueEarlierToday.value.has(r.id))
  )

  const otherRoutines = computed(() =>
    store.routines.filter(
      (r) => !dueRoutineIds.value.has(r.id) && !dueEarlierToday.value.has(r.id)
    )
  )

  const sortedRoutines = computed(() => {
    return [...store.routines].sort((a, b) => {
      const aIsDue = dueRoutineIds.value.has(a.id)
      const bIsDue = dueRoutineIds.value.has(b.id)
      const aIsEarlier = dueEarlierToday.value.has(a.id)
      const bIsEarlier = dueEarlierToday.value.has(b.id)

      // Due now comes first
      if (aIsDue && !bIsDue) return -1
      if (!aIsDue && bIsDue) return 1

      // Then earlier today
      if (aIsEarlier && !bIsEarlier) return -1
      if (!aIsEarlier && bIsEarlier) return 1

      // Otherwise maintain original order
      return 0
    })
  })

  return {
    dueRoutineIds,
    dueEarlierToday,
    isRoutineDue,
    isRoutineDueEarlier,
    getEarlierDueTime,
    hasDueRoutines,
    hasDueEarlierRoutines,
    dueNowRoutines,
    earlierTodayRoutines,
    otherRoutines,
    sortedRoutines,
    checkRoutines, // Expose for manual refresh
  }
}
