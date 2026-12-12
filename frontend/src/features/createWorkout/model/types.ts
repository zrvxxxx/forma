import type { ReactNode } from 'react'

import type { Exercise } from '@/entities/exercise/model/types'

export interface Workout {
  name: string | null
  date: string | null
  review: string | null
  nextNote: string | null
  exercises: Exercise[]
}

export interface WorkoutCardProps {
  workout: Workout
  deleteAction?: ReactNode
}
