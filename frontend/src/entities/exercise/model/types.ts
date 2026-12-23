import type { Set } from '@/entities/set/model/types'

export interface Exercise {
  id: string
  name: string
  slug: string
  timeMode: 'base' | 'custom'
  restTime?: string
  sets: Set[]
  isConfirmed: boolean
}

export interface ExerciseBlockProps {
  index: number
  sets: Set[]
  name: string
  timeMode?: 'base' | 'custom'
  restTime: string
  renderSets: (sets: Set[], index: number) => React.JSX.Element
  setIsModalActive: React.Dispatch<
    React.SetStateAction<
      false | { time: string; setIndex?: number | undefined; exerciseIndex: number }
    >
  >
  setExerciseConfirmed: (confirmed: boolean, index: number) => void
  addSet: (exerciseIndex: number) => void
  deleteExercise: (exerciseIndex: number) => void
}

export const MUSCLE_GROUPS = ['chest', 'back', 'shoulders', 'arms', 'core', 'legs'] as const

export type MuscleGroup = (typeof MUSCLE_GROUPS)[number]

export const MUSCLE_ROLES = ['agonist', 'synergist', 'stabilizer', 'antagonist'] as const

export type MuscleRole = (typeof MUSCLE_ROLES)[number]

export interface ExerciseLibrary {
  slug: string
  name: string
}

export interface ExerciseCardProps {
  exercise: ExerciseLibrary
}

export interface ExerciseLibraryItem {
  slug: string
  name: string
  group: MuscleGroup
  role: MuscleRole
}

export interface ExerciseInfoMuscle {
  muscle: string
  name: string
  group: MuscleGroup
  role: MuscleRole
}

export interface ExerciseMuscle {
  slug: string
  name: string
  group: MuscleGroup
  role: MuscleRole
}

export interface ExerciseInfo extends ExerciseLibrary {
  media: string | null
  videoUrl: string | null
  muscles: ExerciseInfoMuscle[]
}
