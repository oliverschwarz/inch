<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useRoutinesStore } from '@/stores/routines'
import { useRoutineReminders } from '@/composables/useRoutineReminders'
import RoutineCard from '@/components/RoutineCard.vue'

const router = useRouter()
const store = useRoutinesStore()
const {
  getEarlierDueTime,
  hasDueRoutines,
  hasDueEarlierRoutines,
  dueNowRoutines,
  earlierTodayRoutines,
  otherRoutines,
} = useRoutineReminders()

const appVersion = __APP_VERSION__
const fileInput = ref<HTMLInputElement | null>(null)
const importError = ref<string | null>(null)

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

function handleImportClick() {
  importError.value = null
  fileInput.value?.click()
}

function handleFileSelect(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (e) => {
    try {
      const content = e.target?.result as string
      const data = JSON.parse(content)

      const validation = store.validateImportData(data)
      if (!validation.valid) {
        importError.value = validation.error || 'Invalid backup file.'
        return
      }

      const hasExistingData = store.routines.length > 0 || store.completions.length > 0
      if (hasExistingData) {
        const confirmed = confirm('This will replace your existing routines and completion history. Continue?')
        if (!confirmed) {
          importError.value = null
          return
        }
      }

      store.importData(data)
      importError.value = null
    } catch {
      importError.value = "This file doesn't appear to be a valid Inch backup."
    }
  }
  reader.onerror = () => {
    importError.value = 'Failed to read the file. Please try again.'
  }
  reader.readAsText(file)

  // Reset the input so the same file can be selected again
  target.value = ''
}
</script>

<template>
  <div class="min-h-screen bg-cream pb-20">
    <header class="bg-white border-b border-cream-dark">
      <div class="max-w-lg mx-auto px-4 py-4 flex items-center justify-between">
        <h1 class="text-xl font-bold text-misty">inch</h1>
        <button
          @click="handleCreateRoutine"
          class="px-4 py-2 text-sm font-medium text-white bg-misty rounded-lg hover:bg-misty-dark transition-colors"
        >
          New routine
        </button>
      </div>
    </header>

    <main class="max-w-lg mx-auto px-4 py-6">
      <div v-if="hasRoutines" class="space-y-6">
        <!-- Due now section -->
        <div v-if="dueNowRoutines.length > 0" class="space-y-3">
          <h2 class="text-sm font-medium text-gray-500 uppercase tracking-wide">Due now</h2>
          <RoutineCard
            v-for="routine in dueNowRoutines"
            :key="routine.id"
            :routine="routine"
            :is-due="true"
            @start="handleStartRoutine"
            @edit="handleEditRoutine"
          />
        </div>

        <!-- Earlier today section -->
        <div v-if="earlierTodayRoutines.length > 0" class="space-y-3">
          <h2 class="text-sm font-medium text-gray-500 uppercase tracking-wide">Earlier today</h2>
          <RoutineCard
            v-for="routine in earlierTodayRoutines"
            :key="routine.id"
            :routine="routine"
            :is-due-earlier="true"
            :due-time="getEarlierDueTime(routine.id)"
            :has-other-due="hasDueRoutines"
            @start="handleStartRoutine"
            @edit="handleEditRoutine"
          />
        </div>

        <!-- Other routines -->
        <div v-if="otherRoutines.length > 0" class="space-y-3">
          <h2 v-if="hasDueRoutines || hasDueEarlierRoutines" class="text-sm font-medium text-gray-500 uppercase tracking-wide">Other routines</h2>
          <RoutineCard
            v-for="routine in otherRoutines"
            :key="routine.id"
            :routine="routine"
            :has-other-due="hasDueRoutines"
            @start="handleStartRoutine"
            @edit="handleEditRoutine"
          />
        </div>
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

    <!-- Footer with import/export and version -->
    <footer class="fixed bottom-0 left-0 right-0 bg-cream border-t border-cream-dark">
      <div class="max-w-lg mx-auto px-4 py-3">
        <!-- Import/Export controls -->
        <div class="flex items-center justify-center gap-4 mb-2">
          <button
            @click="handleExport"
            class="text-xs text-slate hover:text-slate-dark transition-colors"
          >
            Export data
          </button>
          <span class="text-slate-light">|</span>
          <button
            @click="handleImportClick"
            class="text-xs text-slate hover:text-slate-dark transition-colors"
          >
            Import data
          </button>
          <input
            ref="fileInput"
            type="file"
            accept=".json"
            class="hidden"
            @change="handleFileSelect"
          />
        </div>

        <!-- Import error message -->
        <p v-if="importError" class="text-xs text-scarlet text-center mb-2">
          {{ importError }}
        </p>

        <!-- Version number -->
        <p class="text-xs text-slate text-center">
          v{{ appVersion }}
        </p>
      </div>
    </footer>
  </div>
</template>
