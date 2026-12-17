import type { Exercise } from '@/entities/exercise/model/types'

export interface Workout {
  id: string
  name: string | null
  date: string | null
  review: string | null
  nextNote: string | null
  exercises: Exercise[]
}

export interface WorkoutCardProps {
  workout: Workout
}

export interface WorkoutDetailsSet {
  id: string
  weight: number | null
  repetitions: number
  restTime: number | null
}

export interface WorkoutDetailsExercise {
  id: string
  slug: string
  restType: 'base' | 'custom'
  restTime: number | null
  sets: WorkoutDetailsSet[]
}

export interface WorkoutDetails {
  name: string | null
  review: string | null
  nextNote: string | null
  date: string
  exercises: WorkoutDetailsExercise[]
}
