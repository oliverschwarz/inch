<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { isSupabaseConfigured } from '@/lib/supabase'

const router = useRouter()
const authStore = useAuthStore()
const appVersion = __APP_VERSION__

const isOpen = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)
const importError = ref<string | null>(null)

const hasNewVersion = computed(() => {
  const lastSeen = localStorage.getItem('inch:lastSeenVersion')
  return lastSeen !== appVersion
})

const emit = defineEmits<{
  export: []
  import: [data: unknown]
}>()

function open() {
  isOpen.value = true
  importError.value = null
}

function close() {
  isOpen.value = false
  importError.value = null
}

function handleBackdropClick(event: MouseEvent) {
  if (event.target === event.currentTarget) {
    close()
  }
}

function handleExport() {
  emit('export')
  close()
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
      emit('import', data)
      close()
    } catch {
      importError.value = "This file doesn't appear to be valid JSON."
    }
  }
  reader.onerror = () => {
    importError.value = 'Failed to read the file. Please try again.'
  }
  reader.readAsText(file)

  // Reset the input so the same file can be selected again
  target.value = ''
}

function handleWhatsNew() {
  close()
  router.push({ name: 'whats-new' })
}

function handleSignIn() {
  close()
  router.push({ name: 'sign-in' })
}

async function handleSignOut() {
  await authStore.signOut()
}

defineExpose({ open, close, hasNewVersion })
</script>

<template>
  <!-- Gear icon trigger -->
  <button
    @click="open"
    class="relative p-2 text-slate hover:text-slate-dark transition-colors"
    aria-label="Settings"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      class="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="2"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
      />
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
    <!-- New version indicator dot -->
    <span
      v-if="hasNewVersion"
      class="absolute top-1 right-1 h-2 w-2 bg-scarlet rounded-full"
    ></span>
  </button>

  <!-- Modal backdrop and content -->
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      @click="handleBackdropClick"
    >
      <div class="bg-cream rounded-xl shadow-lg w-full max-w-sm">
        <!-- Header -->
        <div class="flex items-center justify-between px-5 py-4 border-b border-cream-dark">
          <h2 class="text-lg font-semibold text-misty-dark">Settings</h2>
          <button
            @click="close"
            class="p-1 text-slate hover:text-slate-dark transition-colors"
            aria-label="Close"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Content -->
        <div class="px-5 py-4 space-y-4">
          <!-- Account section (only if Supabase is configured) -->
          <div v-if="isSupabaseConfigured">
            <h3 class="text-sm font-medium text-slate-dark mb-3">Account</h3>
            <div class="space-y-2">
              <!-- Signed in state -->
              <template v-if="authStore.isAuthenticated">
                <div class="px-4 py-3 bg-white rounded-lg">
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-slate">Email</span>
                    <span class="text-sm text-slate-dark truncate ml-2">{{ authStore.userEmail }}</span>
                  </div>
                </div>
                <button
                  @click="handleSignOut"
                  class="w-full text-left px-4 py-3 bg-white rounded-lg text-sm text-scarlet hover:bg-cream-dark transition-colors"
                >
                  Sign out
                </button>
              </template>
              <!-- Signed out state -->
              <template v-else>
                <button
                  @click="handleSignIn"
                  class="w-full text-left px-4 py-3 bg-white rounded-lg text-sm text-misty-dark hover:bg-cream-dark transition-colors"
                >
                  Sign in to sync
                </button>
                <p class="text-xs text-slate px-1">
                  Sync your routines across devices
                </p>
              </template>
            </div>
          </div>

          <!-- Data section -->
          <div>
            <h3 class="text-sm font-medium text-slate-dark mb-3">Data</h3>
            <div class="space-y-2">
              <button
                @click="handleExport"
                class="w-full text-left px-4 py-3 bg-white rounded-lg text-sm text-misty-dark hover:bg-cream-dark transition-colors"
              >
                Export data
              </button>
              <button
                @click="handleImportClick"
                class="w-full text-left px-4 py-3 bg-white rounded-lg text-sm text-misty-dark hover:bg-cream-dark transition-colors"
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
            <p v-if="importError" class="text-xs text-scarlet mt-2">
              {{ importError }}
            </p>
          </div>

          <!-- About section -->
          <div>
            <h3 class="text-sm font-medium text-slate-dark mb-3">About</h3>
            <div class="space-y-2">
              <div class="px-4 py-3 bg-white rounded-lg">
                <div class="flex items-center justify-between">
                  <span class="text-sm text-slate">Version</span>
                  <span class="text-sm text-slate-dark">{{ appVersion }}</span>
                </div>
              </div>
              <button
                @click="handleWhatsNew"
                class="w-full text-left px-4 py-3 bg-white rounded-lg text-sm text-misty-dark hover:bg-cream-dark transition-colors flex items-center justify-between"
              >
                <span>What's New</span>
                <span
                  v-if="hasNewVersion"
                  class="h-2 w-2 bg-scarlet rounded-full"
                ></span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
