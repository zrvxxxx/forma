import type { Exercise } from '@/entities/exercise/model/types'

export interface Workout {
  date: string
  review: string
  nextNote: string
  exercises: Exercise[]
}
