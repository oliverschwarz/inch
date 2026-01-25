<script setup lang="ts">
import type { Routine, RoutineColor } from '@/types/routine'
import { useRoutinesStore } from '@/stores/routines'
import { computed } from 'vue'

const props = defineProps<{
  routine: Routine
  isDue?: boolean
  isDueEarlier?: boolean
  dueTime?: string | null
  hasOtherDue?: boolean
}>()

const emit = defineEmits<{
  start: [routineId: string]
  edit: [routineId: string]
}>()

const store = useRoutinesStore()

const colorClasses = computed(() => {
  const colorMap: Record<RoutineColor, { border: string; bg: string; bgMuted: string; text: string }> = {
    scarlet: {
      border: 'border-l-scarlet',
      bg: 'bg-scarlet hover:bg-scarlet-dark',
      bgMuted: 'bg-scarlet/30 hover:bg-scarlet/40 text-scarlet-dark',
      text: 'text-scarlet',
    },
    misty: {
      border: 'border-l-misty',
      bg: 'bg-misty hover:bg-misty-dark',
      bgMuted: 'bg-misty/30 hover:bg-misty/40 text-misty-dark',
      text: 'text-misty',
    },
    desert: {
      border: 'border-l-desert',
      bg: 'bg-desert hover:bg-desert-dark',
      bgMuted: 'bg-desert/30 hover:bg-desert/40 text-desert-dark',
      text: 'text-desert',
    },
    sage: {
      border: 'border-l-sage',
      bg: 'bg-sage hover:bg-sage-dark',
      bgMuted: 'bg-sage/30 hover:bg-sage/40 text-sage-dark',
      text: 'text-sage',
    },
    plum: {
      border: 'border-l-plum',
      bg: 'bg-plum hover:bg-plum-dark',
      bgMuted: 'bg-plum/30 hover:bg-plum/40 text-plum-dark',
      text: 'text-plum',
    },
    slate: {
      border: 'border-l-slate',
      bg: 'bg-slate hover:bg-slate-dark',
      bgMuted: 'bg-slate/30 hover:bg-slate/40 text-slate-dark',
      text: 'text-slate',
    },
  }
  return colorMap[props.routine.color] || colorMap.misty
})

const buttonClasses = computed(() => {
  if (props.isDue) {
    // Due now: full color button with pulse
    return [colorClasses.value.bg, 'text-white', 'animate-pulse']
  } else if (props.isDueEarlier) {
    // Due earlier today: full color button, no pulse (subdued urgency)
    return [colorClasses.value.bg, 'text-white']
  } else if (props.hasOtherDue) {
    // Not due but others are: muted button
    return [colorClasses.value.bgMuted]
  } else {
    // Normal state: full color button
    return [colorClasses.value.bg, 'text-white']
  }
})

const dueTimeFormatted = computed(() => {
  if (!props.dueTime) return null
  const [hours, minutes] = props.dueTime.split(':').map(Number)
  const date = new Date()
  date.setHours(hours, minutes)
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
})

const lastCompleted = computed(() => {
  const completions = store.getCompletionsForRoutine(props.routine.id)
  if (completions.length === 0) return null
  return new Date(completions[0].completedAt)
})

const lastCompletedText = computed(() => {
  if (!lastCompleted.value) return 'Never completed'
  const now = new Date()
  const diff = now.getTime() - lastCompleted.value.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (days === 0) return 'Completed today'
  if (days === 1) return 'Completed yesterday'
  return `Completed ${days} days ago`
})

const triggerLabel = computed(() => {
  const trigger = props.routine.trigger
  if (trigger.type === 'manual') return 'Manual'

  const time = trigger.time
  if (trigger.recurrence === 'daily') return `Daily at ${time}`

  if (trigger.recurrence === 'weekly' && trigger.weekdays) {
    const dayNames: Record<string, string> = {
      mon: 'Mon',
      tue: 'Tue',
      wed: 'Wed',
      thu: 'Thu',
      fri: 'Fri',
      sat: 'Sat',
      sun: 'Sun',
    }
    const days = trigger.weekdays.map((d) => dayNames[d]).join(', ')
    return `${days} at ${time}`
  }

  if (trigger.recurrence === 'monthly') {
    return `Monthly on day ${trigger.monthDay} at ${time}`
  }

  return 'Scheduled'
})

const itemCount = computed(() => {
  const count = props.routine.items.length
  return `${count} ${count === 1 ? 'item' : 'items'}`
})

function handleStart() {
  emit('start', props.routine.id)
}

function handleEdit() {
  emit('edit', props.routine.id)
}
</script>

<template>
  <div
    :class="[
      'bg-white border border-cream-dark border-l-4 rounded-lg p-4 transition-colors',
      colorClasses.border,
    ]"
  >
    <div class="flex items-start justify-between gap-4">
      <!-- Drag handle -->
      <button
        type="button"
        class="drag-handle p-1 text-slate cursor-grab active:cursor-grabbing hover:text-slate-dark touch-none shrink-0 -ml-1"
        aria-label="Drag to reorder"
      >
        <svg
          class="w-5 h-5"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <circle cx="9" cy="5" r="1.5" />
          <circle cx="15" cy="5" r="1.5" />
          <circle cx="9" cy="12" r="1.5" />
          <circle cx="15" cy="12" r="1.5" />
          <circle cx="9" cy="19" r="1.5" />
          <circle cx="15" cy="19" r="1.5" />
        </svg>
      </button>
      <div class="flex-1 min-w-0">
        <h3 class="text-lg font-medium text-gray-900 truncate">
          {{ routine.name }}
        </h3>
        <div class="mt-1 flex items-center gap-3 text-sm text-gray-500">
          <span>{{ itemCount }}</span>
          <span class="text-cream-dark">·</span>
          <span>{{ triggerLabel }}</span>
        </div>
        <p v-if="isDueEarlier && dueTimeFormatted" class="mt-2 text-sm" :class="colorClasses.text">
          Scheduled for {{ dueTimeFormatted }}
        </p>
        <p v-else class="mt-2 text-sm text-gray-400">{{ lastCompletedText }}</p>
      </div>
      <div class="shrink-0 flex items-center gap-2">
        <button
          @click="handleEdit"
          class="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Edit routine"
        >
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
        </button>
        <button
          @click="handleStart"
          :class="[
            'px-4 py-2 text-sm font-medium rounded-lg transition-colors',
            buttonClasses,
          ]"
        >
          Start
        </button>
      </div>
    </div>
  </div>
</template>
