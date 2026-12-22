import type { MuscleGroup, MuscleRole } from '@/entities/exercise/model/types'

export interface ExerciseMuscle {
  slug: string
  name: string
  group: MuscleGroup
  role: MuscleRole
}

export interface ExerciseDetails {
  slug: string
  name: string
  videoUrl: string | null
  muscles: ExerciseMuscle[]
}

export interface MuscleCountForms {
  one: string
  few?: string
  many?: string
  other: string
}

export interface ExercisePageCopy {
  pageTitle: string
  loadingLabel: string
  notFound: string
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
