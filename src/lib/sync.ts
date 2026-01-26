import { supabase } from './supabase'
import type { Routine, Completion } from '@/types/routine'

export interface SyncError {
  code: string
  message: string
}

export interface SyncResult<T> {
  data: T | null
  error: SyncError | null
}

// Convert local routine format to database format
function routineToDb(routine: Routine, userId: string, displayOrder: number) {
  return {
    id: routine.id,
    user_id: userId,
    name: routine.name,
    note: routine.note || null,
    items: routine.items,
    trigger: routine.trigger,
    display_order: displayOrder,
    created_at: routine.createdAt,
    updated_at: routine.updatedAt,
  }
}

// Convert database format to local routine format
function dbToRoutine(row: Record<string, unknown>): Routine {
  return {
    id: row.id as string,
    name: row.name as string,
    note: (row.note as string) || undefined,
    color: 'misty', // Will be assigned based on index
    items: row.items as Routine['items'],
    trigger: row.trigger as Routine['trigger'],
    createdAt: row.created_at as string,
    updatedAt: row.updated_at as string,
  }
}

// Convert local completion format to database format
function completionToDb(completion: Completion, userId: string) {
  return {
    id: completion.id,
    user_id: userId,
    routine_id: completion.routineId,
    completed_at: completion.completedAt,
  }
}

// Convert database format to local completion format
function dbToCompletion(row: Record<string, unknown>): Completion {
  return {
    id: row.id as string,
    routineId: row.routine_id as string,
    completedAt: row.completed_at as string,
    itemsChecked: [], // Not stored in DB, only used during active session
  }
}

// Fetch all routines for the current user
export async function fetchRoutines(userId: string): Promise<SyncResult<Routine[]>> {
  if (!supabase) {
    return { data: null, error: { code: 'NOT_CONFIGURED', message: 'Supabase not configured' } }
  }

  try {
    const { data, error } = await supabase
      .from('routines')
      .select('*')
      .eq('user_id', userId)
      .order('display_order', { ascending: true })

    if (error) throw error

    const routines = (data || []).map(dbToRoutine)
    return { data: routines, error: null }
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to fetch routines'
    return { data: null, error: { code: 'FETCH_ERROR', message } }
  }
}

// Fetch all completions for the current user
export async function fetchCompletions(userId: string): Promise<SyncResult<Completion[]>> {
  if (!supabase) {
    return { data: null, error: { code: 'NOT_CONFIGURED', message: 'Supabase not configured' } }
  }

  try {
    const { data, error } = await supabase
      .from('completions')
      .select('*')
      .eq('user_id', userId)
      .order('completed_at', { ascending: false })

    if (error) throw error

    const completions = (data || []).map(dbToCompletion)
    return { data: completions, error: null }
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to fetch completions'
    return { data: null, error: { code: 'FETCH_ERROR', message } }
  }
}

// Upload all local routines to the server (for migration)
export async function uploadRoutines(
  routines: Routine[],
  userId: string
): Promise<SyncResult<void>> {
  if (!supabase) {
    return { data: null, error: { code: 'NOT_CONFIGURED', message: 'Supabase not configured' } }
  }

  try {
    // Delete existing routines first
    const { error: deleteError } = await supabase
      .from('routines')
      .delete()
      .eq('user_id', userId)

    if (deleteError) throw deleteError

    // Insert all routines
    if (routines.length > 0) {
      const dbRoutines = routines.map((r, i) => routineToDb(r, userId, i))
      const { error: insertError } = await supabase.from('routines').insert(dbRoutines)
      if (insertError) throw insertError
    }

    return { data: undefined, error: null }
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to upload routines'
    return { data: null, error: { code: 'UPLOAD_ERROR', message } }
  }
}

// Upload all local completions to the server (for migration)
export async function uploadCompletions(
  completions: Completion[],
  userId: string
): Promise<SyncResult<void>> {
  if (!supabase) {
    return { data: null, error: { code: 'NOT_CONFIGURED', message: 'Supabase not configured' } }
  }

  try {
    // Delete existing completions first
    const { error: deleteError } = await supabase
      .from('completions')
      .delete()
      .eq('user_id', userId)

    if (deleteError) throw deleteError

    // Insert all completions
    if (completions.length > 0) {
      const dbCompletions = completions.map((c) => completionToDb(c, userId))
      const { error: insertError } = await supabase.from('completions').insert(dbCompletions)
      if (insertError) throw insertError
    }

    return { data: undefined, error: null }
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to upload completions'
    return { data: null, error: { code: 'UPLOAD_ERROR', message } }
  }
}

// Save a single routine to the server
export async function saveRoutine(
  routine: Routine,
  userId: string,
  displayOrder: number
): Promise<SyncResult<void>> {
  if (!supabase) {
    return { data: null, error: { code: 'NOT_CONFIGURED', message: 'Supabase not configured' } }
  }

  try {
    const dbRoutine = routineToDb(routine, userId, displayOrder)
    const { error } = await supabase.from('routines').upsert(dbRoutine)
    if (error) throw error
    return { data: undefined, error: null }
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to save routine'
    return { data: null, error: { code: 'SAVE_ERROR', message } }
  }
}

// Delete a routine from the server
export async function deleteRoutineFromServer(
  routineId: string,
  userId: string
): Promise<SyncResult<void>> {
  if (!supabase) {
    return { data: null, error: { code: 'NOT_CONFIGURED', message: 'Supabase not configured' } }
  }

  try {
    const { error } = await supabase
      .from('routines')
      .delete()
      .eq('id', routineId)
      .eq('user_id', userId)

    if (error) throw error
    return { data: undefined, error: null }
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to delete routine'
    return { data: null, error: { code: 'DELETE_ERROR', message } }
  }
}

// Save a single completion to the server
export async function saveCompletion(
  completion: Completion,
  userId: string
): Promise<SyncResult<void>> {
  if (!supabase) {
    return { data: null, error: { code: 'NOT_CONFIGURED', message: 'Supabase not configured' } }
  }

  try {
    const dbCompletion = completionToDb(completion, userId)
    const { error } = await supabase.from('completions').insert(dbCompletion)
    if (error) throw error
    return { data: undefined, error: null }
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to save completion'
    return { data: null, error: { code: 'SAVE_ERROR', message } }
  }
}

// Update routine order on the server
export async function updateRoutineOrder(
  routineIds: string[],
  userId: string
): Promise<SyncResult<void>> {
  if (!supabase) {
    return { data: null, error: { code: 'NOT_CONFIGURED', message: 'Supabase not configured' } }
  }

  const client = supabase

  try {
    // Update each routine's display_order
    const updates = routineIds.map((id, index) =>
      client
        .from('routines')
        .update({ display_order: index })
        .eq('id', id)
        .eq('user_id', userId)
    )

    const results = await Promise.all(updates)
    const errors = results.filter((r) => r.error)
    if (errors.length > 0) {
      throw errors[0].error
    }

    return { data: undefined, error: null }
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to update routine order'
    return { data: null, error: { code: 'UPDATE_ERROR', message } }
  }
}
