import type { Exercise } from '@/entities/exercise/model/types'

export interface Workout {
  date: string | null
  review: string | null
  nextNote: string | null
  exercises: Exercise[]
}

export interface WorkoutCardProps {
  workout: Workout
}
