import type { Exercise } from '@/entities/exercise/model/types'

export interface Workout {
  date: string
  review: string | null
  nextNote: string | null
  exercises: Exercise[]
}
