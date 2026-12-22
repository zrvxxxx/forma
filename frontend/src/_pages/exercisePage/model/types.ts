import type { MuscleGroup, MuscleRole } from '@/entities/exercise/model/types'

export interface ExerciseMuscle {
  slug: string
  name: string
  group: MuscleGroup
  role: MuscleRole
}

export interface MockExercise {
  slug: string
  name: string
  primaryGroup: MuscleGroup
  description: string
  fact?: string
  videoUrl?: string
  videoPoster?: string
  muscles: ExerciseMuscle[]
}

export interface MuscleCountForms {
  one: string
  few?: string
  many?: string
  other: string
}

export interface ExercisePageCopy {
  overview: {
    eyebrow: string
    caption: string
  }
  media: {
    title: string
    playerLabel: string
    placeholderTitle: string
    placeholderText: string
    unsupportedText: string
  }
  about: {
    title: string
  }
  metrics: {
    totalMuscles: string
    primaryMuscles: string
    groups: string
  }
  groupDistribution: {
    title: string
    caption: string
  }
  roleDistribution: {
    title: string
    caption: string
    chartLabel: string
    totalLabel: string
  }
  muscles: {
    title: string
    caption: string
  }
  roles: Record<MuscleRole, string>
  groups: Record<MuscleGroup, string>
  muscleCountForms: MuscleCountForms
}
