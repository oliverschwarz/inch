<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useRoutinesStore } from '@/stores/routines'
import type { RoutineColor } from '@/types/routine'

const router = useRouter()
const route = useRoute()
const store = useRoutinesStore()

// Truncate URL for display while keeping full href
function truncateUrl(url: string, maxLength: number = 40): string {
  if (url.length <= maxLength) return url
  // Show beginning and end with ellipsis in middle
  const start = url.slice(0, Math.floor(maxLength * 0.6))
  const end = url.slice(-Math.floor(maxLength * 0.25))
  return `${start}...${end}`
}

// Convert URLs in text to clickable links
function linkifyText(text: string): string {
  const urlPattern = /(\bhttps?:\/\/[^\s<>[\]]+|\bwww\.[^\s<>[\]]+)/gi
  return text.replace(urlPattern, (url) => {
    const href = url.startsWith('www.') ? `https://${url}` : url
    const displayUrl = truncateUrl(url)
    const escapedDisplay = escapeHtml(displayUrl)
    return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" class="text-misty underline hover:text-misty-dark inline-block max-w-full align-bottom" style="word-break: break-all;" data-link="true" title="${escapeHtml(url)}">${escapedDisplay}</a>`
  })
}

function escapeHtml(text: string): string {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}

// Prevent link clicks from toggling checkbox
function handleLinkClick(event: MouseEvent) {
  const target = event.target as HTMLElement
  if (target.tagName === 'A' || target.closest('a[data-link="true"]')) {
    event.stopPropagation()
  }
}

onMounted(() => {
  document.addEventListener('click', handleLinkClick, true)
})

onUnmounted(() => {
  document.removeEventListener('click', handleLinkClick, true)
})

const routineId = computed(() => route.params.id as string)
const routine = computed(() => store.getRoutineById(routineId.value))

const colorClasses = computed(() => {
  const colorMap: Record<RoutineColor, { progress: string; checkbox: string }> = {
    scarlet: { progress: 'bg-scarlet', checkbox: 'bg-scarlet border-scarlet' },
    misty: { progress: 'bg-misty', checkbox: 'bg-misty border-misty' },
    desert: { progress: 'bg-desert', checkbox: 'bg-desert border-desert' },
    sage: { progress: 'bg-sage', checkbox: 'bg-sage border-sage' },
    plum: { progress: 'bg-plum', checkbox: 'bg-plum border-plum' },
    slate: { progress: 'bg-slate', checkbox: 'bg-slate border-slate' },
  }
  return colorMap[routine.value?.color || 'misty']
})

const allChecked = computed(() => {
  if (!routine.value || !store.activeRoutine) return false
  return routine.value.items.every((item) =>
    store.activeRoutine!.checkedItemIds.includes(item.id)
  )
})

const checkedCount = computed(() => {
  if (!store.activeRoutine) return 0
  return store.activeRoutine.checkedItemIds.length
})

function handleToggle(itemId: string) {
  store.toggleItem(itemId)
}

async function handleDone() {
  await store.completeRoutine()
  router.push({ name: 'routines' })
}

function handleAbandon() {
  store.abandonRoutine()
  router.push({ name: 'routines' })
}
</script>

<template>
  <div class="min-h-screen bg-cream">
    <header class="bg-white border-b border-cream-dark">
      <div class="max-w-lg mx-auto px-4 py-4 flex items-center justify-between">
        <button
          @click="handleAbandon"
          class="text-sm text-gray-500 hover:text-misty"
        >
          Cancel
        </button>
        <h1 class="text-lg font-medium text-misty-dark truncate px-4">
          {{ routine?.name }}
        </h1>
        <button
          @click="handleDone"
          class="text-sm font-medium text-misty hover:text-misty-dark"
        >
          Done
        </button>
      </div>
    </header>

    <main v-if="routine" class="max-w-lg mx-auto px-4 py-6">
      <!-- Note -->
      <p v-if="routine.note" class="text-sm text-slate mb-4 italic">
        {{ routine.note }}
      </p>

      <!-- Progress indicator -->
      <div class="mb-6">
        <div class="flex justify-between text-sm text-gray-500 mb-1">
          <span>{{ checkedCount }} of {{ routine.items.length }}</span>
          <span v-if="allChecked" class="text-gray-700 font-medium"
            >All done</span
          >
        </div>
        <div class="h-1.5 bg-cream-dark rounded-full overflow-hidden">
          <div
            :class="['h-full transition-all duration-200', colorClasses.progress]"
            :style="{
              width: `${(checkedCount / routine.items.length) * 100}%`,
            }"
          />
        </div>
      </div>

      <!-- Checklist -->
      <ul class="space-y-2">
        <li v-for="item in routine.items" :key="item.id">
          <button
            @click="handleToggle(item.id)"
            class="w-full flex items-center gap-3 p-3 bg-white border border-cream-dark rounded-lg hover:border-gray-300 transition-colors text-left"
          >
            <div
              :class="[
                'w-5 h-5 rounded border-2 flex items-center justify-center transition-colors',
                store.isItemChecked(item.id)
                  ? colorClasses.checkbox
                  : 'border-cream-dark',
              ]"
            >
              <svg
                v-if="store.isItemChecked(item.id)"
                class="w-3 h-3 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="3"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <span
              :class="[
                'flex-1',
                store.isItemChecked(item.id)
                  ? 'text-gray-400 line-through'
                  : 'text-gray-700',
              ]"
              v-html="linkifyText(item.text)"
            />
          </button>
        </li>
      </ul>
    </main>

    <main v-else class="max-w-lg mx-auto px-4 py-16 text-center">
      <p class="text-gray-500">Routine not found.</p>
      <button
        @click="router.push({ name: 'routines' })"
        class="mt-4 text-sm text-misty hover:text-misty-dark"
      >
        Back to routines
      </button>
    </main>
  </div>
</template>
