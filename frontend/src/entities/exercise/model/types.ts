import type { Set } from '@/entities/set/model/types'

export interface Exercise {
  id: string
  name: string
  timeMode: 'base' | 'custom'
  restTime?: string
  sets: Set[]
}

export interface ExerciseBlockProps {
  name: string
  timeMode?: 'base' | 'custom'
  restTime: string
  children: React.ReactNode
  setIsModalActive: () => void
  addSet: () => void
  deleteExercise: () => void
}
