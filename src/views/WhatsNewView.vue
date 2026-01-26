<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import changelog from '@/data/changelog.json'

const router = useRouter()
const appVersion = __APP_VERSION__

interface Change {
  type: 'added' | 'changed' | 'fixed' | 'removed'
  text: string
}

interface Release {
  version: string
  date: string
  changes: Change[]
}

const releases = changelog as Release[]

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function getChangeTypeLabel(type: Change['type']): string {
  const labels: Record<Change['type'], string> = {
    added: 'New',
    changed: 'Changed',
    fixed: 'Fixed',
    removed: 'Removed',
  }
  return labels[type]
}

function getChangeTypeColor(type: Change['type']): string {
  const colors: Record<Change['type'], string> = {
    added: 'bg-sage text-white',
    changed: 'bg-misty text-white',
    fixed: 'bg-desert text-white',
    removed: 'bg-slate text-white',
  }
  return colors[type]
}

function handleBack() {
  router.push({ name: 'routines' })
}

onMounted(() => {
  // Mark current version as seen
  localStorage.setItem('inch:lastSeenVersion', appVersion)
})
</script>

<template>
  <div class="min-h-screen bg-cream">
    <header class="bg-white border-b border-cream-dark">
      <div class="max-w-lg mx-auto px-4 py-4 flex items-center gap-4">
        <button
          @click="handleBack"
          class="p-1 text-slate hover:text-slate-dark transition-colors"
          aria-label="Back"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 class="text-xl font-bold text-misty">What's New</h1>
      </div>
    </header>

    <main class="max-w-lg mx-auto px-4 py-6">
      <div class="space-y-6">
        <div
          v-for="release in releases"
          :key="release.version"
          class="bg-white rounded-lg p-5"
        >
          <div class="flex items-baseline justify-between mb-4">
            <h2 class="text-lg font-semibold text-misty-dark">
              Version {{ release.version }}
              <span
                v-if="release.version === appVersion"
                class="ml-2 text-xs font-normal text-sage"
              >
                Current
              </span>
            </h2>
            <span class="text-sm text-slate">{{ formatDate(release.date) }}</span>
          </div>

          <ul class="space-y-2">
            <li
              v-for="(change, index) in release.changes"
              :key="index"
              class="flex items-start gap-3"
            >
              <span
                :class="[
                  'text-xs font-medium px-2 py-0.5 rounded',
                  getChangeTypeColor(change.type),
                ]"
              >
                {{ getChangeTypeLabel(change.type) }}
              </span>
              <span class="text-sm text-slate-dark">{{ change.text }}</span>
            </li>
          </ul>
        </div>
      </div>
    </main>
  </div>
</template>
