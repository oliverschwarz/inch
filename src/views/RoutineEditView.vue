<script setup lang="ts">
import { ref, computed, onMounted, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useRoutinesStore } from '@/stores/routines'
import type { Trigger, Weekday, RecurrencePattern } from '@/types/routine'
import draggable from 'vuedraggable'

const router = useRouter()
const route = useRoute()
const store = useRoutinesStore()

const routineId = computed(() => route.params.id as string)
const originalRoutine = computed(() => store.getRoutineById(routineId.value))

// History
const allCompletions = computed(() =>
  store.getCompletionsForRoutine(routineId.value)
)
const completionCount = computed(() => allCompletions.value.length)
const recentCompletions = computed(() => allCompletions.value.slice(0, 10))

function formatDateShort(isoDate: string): string {
  const date = new Date(isoDate)
  const now = new Date()
  const sameYear = date.getFullYear() === now.getFullYear()

  const month = date.toLocaleDateString('en-US', { month: 'short' })
  const day = date.getDate()

  return sameYear ? `${month} ${day}` : `${month} ${day}, ${date.getFullYear()}`
}

function formatDateLong(isoDate: string): string {
  const date = new Date(isoDate)
  const weekday = date.toLocaleDateString('en-US', { weekday: 'long' })
  const month = date.toLocaleDateString('en-US', { month: 'short' })
  const day = date.getDate()

  return `${weekday}, ${month} ${day}`
}

// Form state
const name = ref('')
const note = ref('')
const NOTE_MAX_LENGTH = 150
const items = ref<{ id: string; text: string }[]>([])
const triggerType = ref<'manual' | 'time'>('manual')
const time = ref('09:00')
const recurrence = ref<RecurrencePattern>('weekly')
const weekdays = ref<Weekday[]>(['mon'])
const monthDay = ref(1)

// Refs for input elements
const itemInputs = ref<HTMLInputElement[]>([])

// Note character counter
const noteCharsRemaining = computed(() => NOTE_MAX_LENGTH - note.value.length)

// Delete confirmation
const showDeleteConfirm = ref(false)

// Load existing data
onMounted(() => {
  const routine = originalRoutine.value
  if (!routine) {
    router.push({ name: 'routines' })
    return
  }

  name.value = routine.name
  note.value = routine.note || ''
  items.value = routine.items.map((item) => ({ ...item }))
  triggerType.value = routine.trigger.type

  if (routine.trigger.type === 'time') {
    time.value = routine.trigger.time
    recurrence.value = routine.trigger.recurrence
    if (routine.trigger.weekdays) {
      weekdays.value = [...routine.trigger.weekdays]
    }
    if (routine.trigger.monthDay) {
      monthDay.value = routine.trigger.monthDay
    }
  }
})

const canSave = computed(() => {
  const hasName = name.value.trim().length > 0
  const hasItems = items.value.some((item) => item.text.trim().length > 0)
  const hasValidTrigger =
    triggerType.value === 'manual' ||
    (triggerType.value === 'time' &&
      (recurrence.value !== 'weekly' || weekdays.value.length > 0))
  return hasName && hasItems && hasValidTrigger
})

const weekdayOptions: { value: Weekday; label: string }[] = [
  { value: 'mon', label: 'Mon' },
  { value: 'tue', label: 'Tue' },
  { value: 'wed', label: 'Wed' },
  { value: 'thu', label: 'Thu' },
  { value: 'fri', label: 'Fri' },
  { value: 'sat', label: 'Sat' },
  { value: 'sun', label: 'Sun' },
]

function addItem() {
  items.value.push({ id: crypto.randomUUID(), text: '' })
}

function removeItem(index: number) {
  if (items.value.length > 1) {
    items.value.splice(index, 1)
  }
}

function handleItemKeydown(event: KeyboardEvent, index: number) {
  if (event.key === 'Enter') {
    event.preventDefault()
    items.value.push({ id: crypto.randomUUID(), text: '' })
    nextTick(() => {
      const newInput = itemInputs.value[index + 1]
      if (newInput) {
        newInput.focus()
      }
    })
  }
}

function toggleWeekday(day: Weekday) {
  const index = weekdays.value.indexOf(day)
  if (index === -1) {
    weekdays.value.push(day)
  } else if (weekdays.value.length > 1) {
    weekdays.value.splice(index, 1)
  }
}

function handleCancel() {
  router.back()
}

async function handleSave() {
  if (!canSave.value || !originalRoutine.value) return

  // Update routine name and trigger
  let trigger: Trigger
  if (triggerType.value === 'manual') {
    trigger = { type: 'manual', enabled: true }
  } else {
    trigger = {
      type: 'time',
      enabled: true,
      time: time.value,
      recurrence: recurrence.value,
      ...(recurrence.value === 'weekly' && { weekdays: [...weekdays.value] }),
      ...(recurrence.value === 'monthly' && { monthDay: monthDay.value }),
    }
  }

  await store.updateRoutine(routineId.value, {
    name: name.value.trim(),
    note: sanitizeNote(note.value.trim()) || undefined,
    trigger,
  })

  // Sync items: delete removed, update existing, add new
  const currentItemIds = new Set(originalRoutine.value.items.map((i) => i.id))
  const newItemIds = new Set(items.value.map((i) => i.id))

  // Delete removed items
  for (const id of currentItemIds) {
    if (!newItemIds.has(id)) {
      await store.deleteItem(routineId.value, id)
    }
  }

  // Update or add items
  for (const item of items.value) {
    if (item.text.trim().length === 0) continue

    if (currentItemIds.has(item.id)) {
      await store.updateItem(routineId.value, item.id, item.text.trim())
    } else {
      await store.addItem(routineId.value, item.text.trim())
    }
  }

  // Reorder items
  const orderedIds = items.value
    .filter((i) => i.text.trim().length > 0)
    .map((i) => i.id)
  await store.reorderItems(routineId.value, orderedIds)

  router.push({ name: 'routines' })
}

function handleDelete() {
  showDeleteConfirm.value = true
}

async function confirmDelete() {
  await store.deleteRoutine(routineId.value)
  router.push({ name: 'routines' })
}

function cancelDelete() {
  showDeleteConfirm.value = false
}

// Sanitize note input - strip any HTML tags and limit length
function sanitizeNote(input: string): string {
  return input.replace(/<[^>]*>/g, '').slice(0, NOTE_MAX_LENGTH)
}
</script>

<template>
  <div class="min-h-screen bg-cream">
    <header class="bg-white border-b border-cream-dark">
      <div class="max-w-lg mx-auto px-4 py-4 flex items-center justify-between">
        <button
          @click="handleCancel"
          class="text-sm text-gray-500 hover:text-misty"
        >
          Cancel
        </button>
        <h1 class="text-lg font-medium text-misty-dark">Edit routine</h1>
        <button
          @click="handleSave"
          :disabled="!canSave"
          class="text-sm font-medium text-misty hover:text-misty-dark disabled:text-gray-300 disabled:cursor-not-allowed"
        >
          Save
        </button>
      </div>
    </header>

    <main class="max-w-lg mx-auto px-4 py-6 space-y-6">
      <!-- Name -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Name
        </label>
        <input
          v-model="name"
          type="text"
          placeholder="e.g., Monday morning"
          class="w-full px-3 py-2 border border-cream-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-misty/20 focus:border-misty"
        />
      </div>

      <!-- Note -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Note
        </label>
        <textarea
          v-model="note"
          :maxlength="NOTE_MAX_LENGTH"
          rows="2"
          placeholder="A short reminder about this routine..."
          class="w-full px-3 py-2 border border-cream-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-misty/20 focus:border-misty resize-none"
        ></textarea>
        <div class="mt-1 text-xs text-right" :class="noteCharsRemaining < 20 ? 'text-scarlet' : 'text-slate'">
          {{ noteCharsRemaining }}
        </div>
      </div>

      <!-- Checklist items -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Checklist
        </label>
        <div class="space-y-2">
          <draggable
            v-model="items"
            item-key="id"
            handle=".drag-handle"
            ghost-class="opacity-50"
            drag-class="shadow-lg"
            :animation="150"
            class="space-y-2"
          >
            <template #item="{ element: item, index }">
              <div class="flex items-center gap-2 bg-white rounded-lg">
                <!-- Drag handle -->
                <button
                  type="button"
                  class="drag-handle p-2 text-slate cursor-grab active:cursor-grabbing hover:text-slate-dark touch-none"
                  aria-label="Drag to reorder"
                >
                  <svg
                    class="w-4 h-4"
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
                <input
                  :ref="(el) => { if (el) itemInputs[index] = el as HTMLInputElement }"
                  v-model="item.text"
                  type="text"
                  :placeholder="`Item ${index + 1}`"
                  class="flex-1 px-3 py-2 border border-cream-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-misty/20 focus:border-misty"
                  @keydown="handleItemKeydown($event, index)"
                />
                <button
                  v-if="items.length > 1"
                  @click="removeItem(index)"
                  class="p-2 text-gray-400 hover:text-scarlet"
                  aria-label="Remove item"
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
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </template>
          </draggable>
          <button
            @click="addItem"
            class="w-full py-2 text-sm text-misty border border-dashed border-misty-light rounded-lg hover:border-misty hover:bg-misty/5"
          >
            + Add item
          </button>
        </div>
      </div>

      <!-- Trigger type -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          When to remind
        </label>
        <div class="flex gap-2">
          <button
            @click="triggerType = 'manual'"
            :class="[
              'flex-1 py-2 px-4 text-sm font-medium rounded-lg border transition-colors',
              triggerType === 'manual'
                ? 'bg-misty text-white border-misty'
                : 'bg-white text-gray-700 border-cream-dark hover:border-misty-light',
            ]"
          >
            Manual
          </button>
          <button
            @click="triggerType = 'time'"
            :class="[
              'flex-1 py-2 px-4 text-sm font-medium rounded-lg border transition-colors',
              triggerType === 'time'
                ? 'bg-misty text-white border-misty'
                : 'bg-white text-gray-700 border-cream-dark hover:border-misty-light',
            ]"
          >
            Scheduled
          </button>
        </div>
      </div>

      <!-- Time trigger options -->
      <div v-if="triggerType === 'time'" class="space-y-4">
        <!-- Time -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Time
          </label>
          <input
            v-model="time"
            type="time"
            class="px-3 py-2 border border-cream-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-misty/20 focus:border-misty"
          />
        </div>

        <!-- Recurrence -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Repeat
          </label>
          <div class="flex gap-2">
            <button
              @click="recurrence = 'daily'"
              :class="[
                'py-2 px-4 text-sm font-medium rounded-lg border transition-colors',
                recurrence === 'daily'
                  ? 'bg-misty text-white border-misty'
                  : 'bg-white text-gray-700 border-cream-dark hover:border-misty-light',
              ]"
            >
              Daily
            </button>
            <button
              @click="recurrence = 'weekly'"
              :class="[
                'py-2 px-4 text-sm font-medium rounded-lg border transition-colors',
                recurrence === 'weekly'
                  ? 'bg-misty text-white border-misty'
                  : 'bg-white text-gray-700 border-cream-dark hover:border-misty-light',
              ]"
            >
              Weekly
            </button>
            <button
              @click="recurrence = 'monthly'"
              :class="[
                'py-2 px-4 text-sm font-medium rounded-lg border transition-colors',
                recurrence === 'monthly'
                  ? 'bg-misty text-white border-misty'
                  : 'bg-white text-gray-700 border-cream-dark hover:border-misty-light',
              ]"
            >
              Monthly
            </button>
          </div>
        </div>

        <!-- Weekdays (for weekly) -->
        <div v-if="recurrence === 'weekly'">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            On days
          </label>
          <div class="flex gap-1">
            <button
              v-for="day in weekdayOptions"
              :key="day.value"
              @click="toggleWeekday(day.value)"
              :class="[
                'w-10 h-10 text-sm font-medium rounded-lg border transition-colors',
                weekdays.includes(day.value)
                  ? 'bg-desert text-white border-desert'
                  : 'bg-white text-gray-700 border-cream-dark hover:border-desert-light',
              ]"
            >
              {{ day.label.charAt(0) }}
            </button>
          </div>
        </div>

        <!-- Month day (for monthly) -->
        <div v-if="recurrence === 'monthly'">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            On day
          </label>
          <select
            v-model="monthDay"
            class="px-3 py-2 border border-cream-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-misty/20 focus:border-misty"
          >
            <option v-for="d in 31" :key="d" :value="d">{{ d }}</option>
          </select>
        </div>
      </div>

      <!-- History section -->
      <div class="pt-6 border-t border-cream-dark">
        <h2 class="text-sm font-medium text-gray-700 mb-3">History</h2>

        <div v-if="completionCount === 0" class="text-sm text-gray-500">
          No completions yet.
        </div>

        <div v-else class="space-y-3">
          <p class="text-sm text-gray-600">
            You've completed this {{ completionCount }}
            {{ completionCount === 1 ? 'time' : 'times' }}.
            <br />
            Most recently on {{ formatDateLong(recentCompletions[0].completedAt) }}.
          </p>

          <div class="flex flex-wrap gap-x-3 gap-y-1 text-sm text-gray-500">
            <span
              v-for="completion in recentCompletions"
              :key="completion.id"
            >
              {{ formatDateShort(completion.completedAt) }}
            </span>
          </div>
        </div>
      </div>

      <!-- Delete section -->
      <div class="pt-6 border-t border-cream-dark">
        <button
          @click="handleDelete"
          class="w-full py-2 text-sm font-medium text-scarlet hover:text-scarlet-dark"
        >
          Delete routine
        </button>
      </div>
    </main>

    <!-- Delete confirmation modal -->
    <div
      v-if="showDeleteConfirm"
      class="fixed inset-0 bg-black/50 flex items-center justify-center p-4"
    >
      <div class="bg-white rounded-lg p-6 max-w-sm w-full">
        <h2 class="text-lg font-medium text-gray-900 mb-2">Delete routine?</h2>
        <p class="text-sm text-gray-500 mb-6">
          This will permanently delete "{{ originalRoutine?.name }}" and its
          history.
        </p>
        <div class="flex gap-3">
          <button
            @click="cancelDelete"
            class="flex-1 py-2 px-4 text-sm font-medium text-gray-700 bg-cream rounded-lg hover:bg-cream-dark"
          >
            Cancel
          </button>
          <button
            @click="confirmDelete"
            class="flex-1 py-2 px-4 text-sm font-medium text-white bg-scarlet rounded-lg hover:bg-scarlet-dark"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
