import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type {
  Routine,
  RoutineItem,
  RoutineColor,
  Trigger,
  Completion,
  ActiveRoutine,
} from '@/types/routine'

const ROUTINE_COLORS: RoutineColor[] = [
  'misty',
  'desert',
  'sage',
  'plum',
  'scarlet',
  'slate',
]

const STORAGE_KEYS = {
  routines: 'inch:routines',
  completions: 'inch:completions',
  activeRoutine: 'inch:activeRoutine',
  hasSeenWelcome: 'inch:hasSeenWelcome',
} as const

function generateId(): string {
  return crypto.randomUUID()
}

function loadFromStorage<T>(key: string, fallback: T): T {
  const stored = localStorage.getItem(key)
  if (!stored) return fallback
  try {
    return JSON.parse(stored) as T
  } catch {
    return fallback
  }
}

function saveToStorage<T>(key: string, data: T): void {
  localStorage.setItem(key, JSON.stringify(data))
}

export interface ExportData {
  version: string
  exportedAt: string
  routines: Routine[]
  completions: Completion[]
}

export const useRoutinesStore = defineStore('routines', () => {
  // State
  const routines = ref<Routine[]>(loadFromStorage(STORAGE_KEYS.routines, []))
  const completions = ref<Completion[]>(
    loadFromStorage(STORAGE_KEYS.completions, [])
  )
  const activeRoutine = ref<ActiveRoutine | null>(
    loadFromStorage(STORAGE_KEYS.activeRoutine, null)
  )
  const hasSeenWelcome = ref<boolean>(
    loadFromStorage(STORAGE_KEYS.hasSeenWelcome, false)
  )

  // Persistence helpers
  function persistRoutines() {
    saveToStorage(STORAGE_KEYS.routines, routines.value)
  }

  function persistCompletions() {
    saveToStorage(STORAGE_KEYS.completions, completions.value)
  }

  function persistActiveRoutine() {
    saveToStorage(STORAGE_KEYS.activeRoutine, activeRoutine.value)
  }

  // Getters
  const getRoutineById = computed(() => {
    return (id: string) => routines.value.find((r) => r.id === id)
  })

  const getCompletionsForRoutine = computed(() => {
    return (routineId: string) =>
      completions.value
        .filter((c) => c.routineId === routineId)
        .sort(
          (a, b) =>
            new Date(b.completedAt).getTime() -
            new Date(a.completedAt).getTime()
        )
  })

  const manualRoutines = computed(() =>
    routines.value.filter((r) => r.trigger.type === 'manual')
  )

  const scheduledRoutines = computed(() =>
    routines.value.filter((r) => r.trigger.type === 'time')
  )

  const isRoutineActive = computed(() => {
    return (routineId: string) => activeRoutine.value?.routineId === routineId
  })

  // Actions
  function getNextColor(): RoutineColor {
    const colorIndex = routines.value.length % ROUTINE_COLORS.length
    return ROUTINE_COLORS[colorIndex]
  }

  function createRoutine(
    name: string,
    items: string[],
    trigger: Trigger,
    note?: string
  ): Routine {
    const now = new Date().toISOString()
    const routine: Routine = {
      id: generateId(),
      name,
      note: note || undefined,
      color: getNextColor(),
      items: items.map((text) => ({ id: generateId(), text })),
      trigger,
      createdAt: now,
      updatedAt: now,
    }
    routines.value.push(routine)
    persistRoutines()
    return routine
  }

  function updateRoutine(
    id: string,
    updates: Partial<Pick<Routine, 'name' | 'note' | 'trigger'>>
  ): Routine | null {
    const routine = routines.value.find((r) => r.id === id)
    if (!routine) return null

    if (updates.name !== undefined) routine.name = updates.name
    if (updates.note !== undefined) routine.note = updates.note
    if (updates.trigger !== undefined) routine.trigger = updates.trigger
    routine.updatedAt = new Date().toISOString()

    persistRoutines()
    return routine
  }

  function deleteRoutine(id: string): boolean {
    const index = routines.value.findIndex((r) => r.id === id)
    if (index === -1) return false

    routines.value.splice(index, 1)

    // Clear active routine if it was this one
    if (activeRoutine.value?.routineId === id) {
      activeRoutine.value = null
      persistActiveRoutine()
    }

    persistRoutines()
    return true
  }

  function addItem(routineId: string, text: string): RoutineItem | null {
    const routine = routines.value.find((r) => r.id === routineId)
    if (!routine) return null

    const item: RoutineItem = { id: generateId(), text }
    routine.items.push(item)
    routine.updatedAt = new Date().toISOString()

    persistRoutines()
    return item
  }

  function updateItem(
    routineId: string,
    itemId: string,
    text: string
  ): boolean {
    const routine = routines.value.find((r) => r.id === routineId)
    if (!routine) return false

    const item = routine.items.find((i) => i.id === itemId)
    if (!item) return false

    item.text = text
    routine.updatedAt = new Date().toISOString()

    persistRoutines()
    return true
  }

  function deleteItem(routineId: string, itemId: string): boolean {
    const routine = routines.value.find((r) => r.id === routineId)
    if (!routine) return false

    const index = routine.items.findIndex((i) => i.id === itemId)
    if (index === -1) return false

    routine.items.splice(index, 1)
    routine.updatedAt = new Date().toISOString()

    // Remove from active routine's checked items if present
    if (activeRoutine.value?.routineId === routineId) {
      activeRoutine.value.checkedItemIds =
        activeRoutine.value.checkedItemIds.filter((id) => id !== itemId)
      persistActiveRoutine()
    }

    persistRoutines()
    return true
  }

  function reorderItems(routineId: string, itemIds: string[]): boolean {
    const routine = routines.value.find((r) => r.id === routineId)
    if (!routine) return false

    const itemMap = new Map(routine.items.map((item) => [item.id, item]))
    const reordered = itemIds
      .map((id) => itemMap.get(id))
      .filter((item): item is RoutineItem => item !== undefined)

    if (reordered.length !== routine.items.length) return false

    routine.items = reordered
    routine.updatedAt = new Date().toISOString()

    persistRoutines()
    return true
  }

  function reorderRoutines(routineIds: string[]): boolean {
    const routineMap = new Map(routines.value.map((r) => [r.id, r]))
    const reordered = routineIds
      .map((id) => routineMap.get(id))
      .filter((routine): routine is Routine => routine !== undefined)

    if (reordered.length !== routines.value.length) return false

    routines.value = reordered
    persistRoutines()
    return true
  }

  function startRoutine(routineId: string): ActiveRoutine | null {
    const routine = routines.value.find((r) => r.id === routineId)
    if (!routine) return null

    activeRoutine.value = {
      routineId,
      startedAt: new Date().toISOString(),
      checkedItemIds: [],
    }

    persistActiveRoutine()
    return activeRoutine.value
  }

  function toggleItem(itemId: string): boolean {
    if (!activeRoutine.value) return false

    const index = activeRoutine.value.checkedItemIds.indexOf(itemId)
    if (index === -1) {
      activeRoutine.value.checkedItemIds.push(itemId)
    } else {
      activeRoutine.value.checkedItemIds.splice(index, 1)
    }

    persistActiveRoutine()
    return true
  }

  function isItemChecked(itemId: string): boolean {
    return activeRoutine.value?.checkedItemIds.includes(itemId) ?? false
  }

  function completeRoutine(): Completion | null {
    if (!activeRoutine.value) return null

    const completion: Completion = {
      id: generateId(),
      routineId: activeRoutine.value.routineId,
      completedAt: new Date().toISOString(),
      itemsChecked: [...activeRoutine.value.checkedItemIds],
    }

    completions.value.push(completion)
    activeRoutine.value = null

    persistCompletions()
    persistActiveRoutine()

    return completion
  }

  function abandonRoutine(): void {
    activeRoutine.value = null
    persistActiveRoutine()
  }

  function createTutorialRoutine(): void {
    const tutorialItems = [
      'Tap this item to check it off',
      'Tap Done when you\'re finished (top right)',
      'Create your first real routine with the + button',
      'Set a reminder time so Inch nudges you',
      'That\'s it — Inch stays quiet until needed',
      'You can delete this list now',
    ]

    const now = new Date().toISOString()
    const routine: Routine = {
      id: generateId(),
      name: 'Getting Started',
      color: 'misty',
      items: tutorialItems.map((text) => ({ id: generateId(), text })),
      trigger: { type: 'manual', enabled: true },
      createdAt: now,
      updatedAt: now,
    }

    routines.value.push(routine)
    hasSeenWelcome.value = true

    persistRoutines()
    saveToStorage(STORAGE_KEYS.hasSeenWelcome, true)
  }

  function markWelcomeSeen(): void {
    hasSeenWelcome.value = true
    saveToStorage(STORAGE_KEYS.hasSeenWelcome, true)
  }

  // Import/Export
  function exportData(): ExportData {
    return {
      version: '1',
      exportedAt: new Date().toISOString(),
      routines: routines.value,
      completions: completions.value,
    }
  }

  function validateImportData(data: unknown): { valid: boolean; error?: string } {
    if (!data || typeof data !== 'object') {
      return { valid: false, error: "This file doesn't appear to be a valid Inch backup." }
    }

    const d = data as Record<string, unknown>

    if (!d.version || typeof d.version !== 'string') {
      return { valid: false, error: 'This backup file is missing version information.' }
    }

    if (!Array.isArray(d.routines)) {
      return { valid: false, error: 'This backup file is missing routine data.' }
    }

    if (!Array.isArray(d.completions)) {
      return { valid: false, error: 'This backup file is missing completion data.' }
    }

    // Basic validation of routine structure
    for (const routine of d.routines) {
      if (!routine || typeof routine !== 'object') {
        return { valid: false, error: 'This backup file contains invalid routine data.' }
      }
      const r = routine as Record<string, unknown>
      if (!r.id || !r.name || !Array.isArray(r.items) || !r.trigger) {
        return { valid: false, error: 'This backup file contains incomplete routine data.' }
      }
    }

    return { valid: true }
  }

  function importData(data: ExportData): void {
    routines.value = data.routines
    completions.value = data.completions
    activeRoutine.value = null

    persistRoutines()
    persistCompletions()
    persistActiveRoutine()
  }

  return {
    // State
    routines,
    completions,
    activeRoutine,
    hasSeenWelcome,

    // Getters
    getRoutineById,
    getCompletionsForRoutine,
    manualRoutines,
    scheduledRoutines,
    isRoutineActive,

    // Routine actions
    createRoutine,
    updateRoutine,
    deleteRoutine,

    // Item actions
    addItem,
    updateItem,
    deleteItem,
    reorderItems,
    reorderRoutines,

    // Active routine actions
    startRoutine,
    toggleItem,
    isItemChecked,
    completeRoutine,
    abandonRoutine,

    // Onboarding actions
    createTutorialRoutine,
    markWelcomeSeen,

    // Import/Export actions
    exportData,
    validateImportData,
    importData,
  }
})
