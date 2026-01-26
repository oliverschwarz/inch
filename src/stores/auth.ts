import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import type { User, Session } from '@supabase/supabase-js'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref<User | null>(null)
  const session = ref<Session | null>(null)
  const loading = ref(true)
  const error = ref<string | null>(null)

  // Getters
  const isAuthenticated = computed(() => !!user.value)
  const userEmail = computed(() => user.value?.email ?? null)
  const canSync = computed(() => isSupabaseConfigured && isAuthenticated.value)

  // Actions
  async function initialize() {
    if (!supabase) {
      loading.value = false
      return
    }

    try {
      // Get initial session
      const { data, error: sessionError } = await supabase.auth.getSession()
      if (sessionError) throw sessionError

      session.value = data.session
      user.value = data.session?.user ?? null

      // Listen for auth changes
      supabase.auth.onAuthStateChange((_event, newSession) => {
        session.value = newSession
        user.value = newSession?.user ?? null
      })
    } catch (e) {
      console.error('Auth initialization error:', e)
      error.value = 'Failed to initialize authentication'
    } finally {
      loading.value = false
    }
  }

  async function signInWithMagicLink(email: string): Promise<{ success: boolean; error?: string }> {
    if (!supabase) {
      return { success: false, error: 'Cloud sync is not configured' }
    }

    error.value = null

    try {
      const { error: signInError } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: window.location.origin,
        },
      })

      if (signInError) throw signInError

      return { success: true }
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Failed to send magic link'
      error.value = message
      return { success: false, error: message }
    }
  }

  async function signOut(): Promise<void> {
    if (!supabase) return

    try {
      await supabase.auth.signOut()
      user.value = null
      session.value = null
      error.value = null
    } catch (e) {
      console.error('Sign out error:', e)
      error.value = 'Failed to sign out'
    }
  }

  function clearError() {
    error.value = null
  }

  return {
    // State
    user,
    session,
    loading,
    error,

    // Getters
    isAuthenticated,
    userEmail,
    canSync,

    // Actions
    initialize,
    signInWithMagicLink,
    signOut,
    clearError,
  }
})
