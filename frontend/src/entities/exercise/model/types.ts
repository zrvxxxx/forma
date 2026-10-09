import type { Set } from '@/entities/set/module/types'

export interface Exercise {
  name: string
  timeMode: 'base' | 'custom'
  restTime?: string
  sets: Set[]
}

export interface ExerciseBlockProps {
  name: string
  timeMode?: 'base' | 'custom'
  restTime: 'string'
  setIsModalActive: () => void
  addSet: () => void
}
