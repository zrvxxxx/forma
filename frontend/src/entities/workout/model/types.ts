import type { Exercise, MuscleGroup, MuscleRole } from '@/entities/exercise/model/types'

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

export interface WorkoutExerciseGroup {
  group: MuscleGroup
  role: MuscleRole
}

export interface WorkoutDetailsExercise {
  id: string
  name: string
  restType: 'base' | 'custom'
  restTime?: number | null
  sets: WorkoutDetailsSet[]
  groups: WorkoutExerciseGroup[]
}

export interface WorkoutDetails {
  name: string | null
  review: string | null
  nextNote: string | null
  date: string
  exercises: WorkoutDetailsExercise[]
}
