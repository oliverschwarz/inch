<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useRoutinesStore } from '@/stores/routines'
import { useRoutineReminders } from '@/composables/useRoutineReminders'
import RoutineCard from '@/components/RoutineCard.vue'
import SettingsModal from '@/components/SettingsModal.vue'
import draggable from 'vuedraggable'

const router = useRouter()
const store = useRoutinesStore()
const {
  getEarlierDueTime,
  hasDueRoutines,
  isRoutineDue,
  isRoutineDueEarlier,
} = useRoutineReminders()

const settingsModal = ref<InstanceType<typeof SettingsModal> | null>(null)

const hasRoutines = computed(() => store.routines.length > 0)
const showWelcome = computed(
  () => !hasRoutines.value && !store.hasSeenWelcome
)

function handleCreateRoutine() {
  router.push({ name: 'routine-create' })
}

function handleStartRoutine(routineId: string) {
  store.startRoutine(routineId)
  router.push({ name: 'routine-active', params: { id: routineId } })
}

function handleEditRoutine(routineId: string) {
  router.push({ name: 'routine-edit', params: { id: routineId } })
}

function handleGetStarted() {
  store.createTutorialRoutine()
}

async function handleReorder() {
  const routineIds = store.routines.map((r) => r.id)
  await store.reorderRoutines(routineIds)
}

function handleExport() {
  const data = store.exportData()
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const date = new Date().toISOString().split('T')[0]
  const filename = `inch-backup-${date}.json`

  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

function handleImport(data: unknown) {
  const validation = store.validateImportData(data)
  if (!validation.valid) {
    alert(validation.error || 'Invalid backup file.')
    return
  }

  const hasExistingData = store.routines.length > 0 || store.completions.length > 0
  if (hasExistingData) {
    const confirmed = confirm('This will replace your existing routines and completion history. Continue?')
    if (!confirmed) {
      return
    }
  }

  // After validation, we know data has the correct shape
  store.importData(data as import('@/stores/routines').ExportData)
}
</script>

<template>
  <div class="min-h-screen bg-cream pb-6">
    <header class="bg-white border-b border-cream-dark">
      <div class="max-w-lg mx-auto px-4 py-4 flex items-center justify-between">
        <h1 class="text-xl font-bold text-misty">inch</h1>
        <div class="flex items-center gap-2">
          <button
            @click="handleCreateRoutine"
            class="px-4 py-2 text-sm font-medium text-white bg-misty rounded-lg hover:bg-misty-dark transition-colors"
          >
            New routine
          </button>
          <SettingsModal
            ref="settingsModal"
            @export="handleExport"
            @import="handleImport"
          />
        </div>
      </div>
    </header>

    <main class="max-w-lg mx-auto px-4 py-6">
      <div v-if="hasRoutines">
        <draggable
          v-model="store.routines"
          item-key="id"
          handle=".drag-handle"
          ghost-class="opacity-50"
          drag-class="shadow-lg"
          :animation="150"
          class="space-y-3"
          @end="handleReorder"
        >
          <template #item="{ element: routine }">
            <RoutineCard
              :routine="routine"
              :is-due="isRoutineDue(routine.id)"
              :is-due-earlier="isRoutineDueEarlier(routine.id)"
              :due-time="getEarlierDueTime(routine.id)"
              :has-other-due="hasDueRoutines"
              @start="handleStartRoutine"
              @edit="handleEditRoutine"
            />
          </template>
        </draggable>
      </div>

      <!-- Welcome screen for first-time users -->
      <div v-else-if="showWelcome" class="text-center py-16 px-4">
        <h2 class="text-2xl font-light text-misty-dark mb-4">
          Welcome to Inch
        </h2>
        <p class="text-gray-600 mb-2">
          This app holds your routines so you don't have to remember them.
        </p>
        <p class="text-gray-600 mb-8">
          We made a short checklist to show you how it works.
        </p>
        <button
          @click="handleGetStarted"
          class="px-6 py-3 text-sm font-medium text-white bg-misty rounded-lg hover:bg-misty-dark transition-colors"
        >
          Start
        </button>
      </div>

      <!-- Empty state for returning users with no routines -->
      <div v-else class="text-center py-16">
        <p class="text-gray-500 mb-4">No routines yet.</p>
        <button
          @click="handleCreateRoutine"
          class="px-4 py-2 text-sm font-medium text-misty-dark bg-white border border-cream-dark rounded-lg hover:bg-cream transition-colors"
        >
          Create your first routine
        </button>
      </div>
    </main>

  </div>
</template>
