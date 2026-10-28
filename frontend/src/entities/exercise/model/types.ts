import type { Set } from '@/entities/set/model/types'

export interface Exercise {
  id: string
  name: string
  timeMode: 'base' | 'custom'
  restTime?: string
  sets: Set[]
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
  addSet: (exerciseIndex: number) => void
  deleteExercise: (exerciseIndex: number) => void
}
