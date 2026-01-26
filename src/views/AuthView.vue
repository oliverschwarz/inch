<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const emailSent = ref(false)
const isSubmitting = ref(false)

async function handleSubmit() {
  if (!email.value.trim() || isSubmitting.value) return

  isSubmitting.value = true
  authStore.clearError()

  const result = await authStore.signInWithMagicLink(email.value.trim())

  isSubmitting.value = false

  if (result.success) {
    emailSent.value = true
  }
}

function handleBack() {
  router.push({ name: 'routines' })
}

function handleTryAgain() {
  emailSent.value = false
  authStore.clearError()
}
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
        <h1 class="text-xl font-bold text-misty">Sign In</h1>
      </div>
    </header>

    <main class="max-w-lg mx-auto px-4 py-8">
      <!-- Email sent confirmation -->
      <div v-if="emailSent" class="bg-white rounded-lg p-6 text-center">
        <div class="mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-12 w-12 mx-auto text-sage"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </div>
        <h2 class="text-lg font-semibold text-misty-dark mb-2">Check your email</h2>
        <p class="text-slate mb-6">
          We sent a magic link to <span class="font-medium text-slate-dark">{{ email }}</span>.
          Click the link to sign in.
        </p>
        <button
          @click="handleTryAgain"
          class="text-sm text-misty hover:text-misty-dark transition-colors"
        >
          Use a different email
        </button>
      </div>

      <!-- Sign in form -->
      <div v-else class="bg-white rounded-lg p-6">
        <div class="mb-6">
          <h2 class="text-lg font-semibold text-misty-dark mb-2">Sign in to sync</h2>
          <p class="text-sm text-slate">
            Enter your email to receive a magic link. No password needed.
          </p>
        </div>

        <form @submit.prevent="handleSubmit">
          <div class="mb-4">
            <label for="email" class="block text-sm font-medium text-slate-dark mb-2">
              Email
            </label>
            <input
              id="email"
              v-model="email"
              type="email"
              placeholder="you@example.com"
              required
              class="w-full px-4 py-3 border border-cream-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-misty focus:border-transparent"
              :disabled="isSubmitting"
            />
          </div>

          <p v-if="authStore.error" class="text-sm text-scarlet mb-4">
            {{ authStore.error }}
          </p>

          <button
            type="submit"
            :disabled="isSubmitting || !email.trim()"
            class="w-full px-4 py-3 text-sm font-medium text-white bg-misty rounded-lg hover:bg-misty-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ isSubmitting ? 'Sending...' : 'Send magic link' }}
          </button>
        </form>

        <p class="mt-6 text-xs text-slate text-center">
          Your routines stay on this device until you sign in.
          After signing in, you can upload them to sync across devices.
        </p>
      </div>
    </main>
  </div>
</template>
