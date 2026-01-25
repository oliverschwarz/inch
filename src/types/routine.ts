export interface RoutineItem {
  id: string
  text: string
}

export type Weekday = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'

export type RecurrencePattern = 'daily' | 'weekly' | 'monthly'

export interface TimeTrigger {
  type: 'time'
  enabled: boolean
  time: string // HH:mm format
  recurrence: RecurrencePattern
  weekdays?: Weekday[] // For weekly recurrence
  monthDay?: number // For monthly recurrence (1-31)
}

export interface ManualTrigger {
  type: 'manual'
  enabled: boolean
}

export type Trigger = TimeTrigger | ManualTrigger

export type RoutineColor =
  | 'scarlet'
  | 'misty'
  | 'desert'
  | 'sage'
  | 'plum'
  | 'slate'

export interface Routine {
  id: string
  name: string
  note?: string // Optional reminder text (max 150 characters, plain text only)
  color: RoutineColor
  items: RoutineItem[]
  trigger: Trigger
  createdAt: string // ISO date string
  updatedAt: string // ISO date string
}

export interface Completion {
  id: string
  routineId: string
  completedAt: string // ISO date string
  itemsChecked: string[] // Array of item IDs that were checked
}

export interface ActiveRoutine {
  routineId: string
  startedAt: string // ISO date string
  checkedItemIds: string[]
}
