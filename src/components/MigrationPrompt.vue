<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoutinesStore } from '@/stores/routines'
import { useAuthStore } from '@/stores/auth'

const routinesStore = useRoutinesStore()
const authStore = useAuthStore()

const isVisible = computed(() => routinesStore.needsMigration && authStore.isAuthenticated)
const isMigrating = ref(false)
const migrationError = ref<string | null>(null)

const routineCount = computed(() => routinesStore.routines.length)
const completionCount = computed(() => routinesStore.completions.length)

async function handleMigrate() {
  isMigrating.value = true
  migrationError.value = null

  const success = await routinesStore.migrateLocalDataToServer()

  isMigrating.value = false

  if (!success) {
    migrationError.value = routinesStore.syncError || 'Migration failed. Please try again.'
  }
}

function handleSkip() {
  // Just mark as migrated without uploading
  localStorage.setItem('inch:hasMigrated', 'true')
  routinesStore.needsMigration = false
  // Sync from server to get any existing cloud data
  routinesStore.syncFromServer()
}

// Check migration status when auth state changes
watch(
  () => authStore.isAuthenticated,
  (isAuthenticated) => {
    if (isAuthenticated) {
      routinesStore.checkMigrationStatus()
    }
  },
  { immediate: true }
)
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isVisible"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
    >
      <div class="bg-cream rounded-xl shadow-lg w-full max-w-sm">
        <div class="px-5 py-4 border-b border-cream-dark">
          <h2 class="text-lg font-semibold text-misty-dark">Upload your routines?</h2>
        </div>

        <div class="px-5 py-4">
          <p class="text-sm text-slate-dark mb-4">
            You have {{ routineCount }} routine{{ routineCount !== 1 ? 's' : '' }}
            <template v-if="completionCount > 0">
              and {{ completionCount }} completion{{ completionCount !== 1 ? 's' : '' }}
            </template>
            on this device.
          </p>

          <p class="text-sm text-slate mb-6">
            Upload them to your account to sync across devices, or skip to start fresh.
          </p>

          <p v-if="migrationError" class="text-sm text-scarlet mb-4">
            {{ migrationError }}
          </p>

          <div class="flex gap-3">
            <button
              @click="handleSkip"
              :disabled="isMigrating"
              class="flex-1 px-4 py-3 text-sm font-medium text-slate-dark bg-white rounded-lg hover:bg-cream-dark transition-colors disabled:opacity-50"
            >
              Skip
            </button>
            <button
              @click="handleMigrate"
              :disabled="isMigrating"
              class="flex-1 px-4 py-3 text-sm font-medium text-white bg-misty rounded-lg hover:bg-misty-dark transition-colors disabled:opacity-50"
            >
              {{ isMigrating ? 'Uploading...' : 'Upload' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
