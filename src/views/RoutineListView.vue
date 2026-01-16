<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useRoutinesStore } from '@/stores/routines'
import { useRoutineReminders } from '@/composables/useRoutineReminders'
import RoutineCard from '@/components/RoutineCard.vue'

const router = useRouter()
const store = useRoutinesStore()
const {
  isRoutineDue,
  isRoutineDueEarlier,
  getEarlierDueTime,
  hasDueRoutines,
  hasDueEarlierRoutines,
  dueNowRoutines,
  earlierTodayRoutines,
  otherRoutines,
} = useRoutineReminders()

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
</script>

<template>
  <div class="min-h-screen bg-cream">
    <header class="bg-white border-b border-cream-dark">
      <div class="max-w-lg mx-auto px-4 py-4 flex items-center justify-between">
        <h1 class="text-xl font-light text-misty-dark">Inch</h1>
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
  </div>
</template>
