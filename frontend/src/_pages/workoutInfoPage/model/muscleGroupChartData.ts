import type { ExerciseLibraryItem, MuscleGroup, MuscleRole } from '@/entities/exercise/model/types'
import { MUSCLE_GROUPS } from '@/entities/exercise/model/types'
import type { WorkoutDetailsExercise } from '@/entities/workout/model/types'

export const MUSCLE_ROLE_WEIGHTS: Record<MuscleRole, number> = {
  agonist: 1,
  synergist: 0.6,
  stabilizer: 0.3,
  antagonist: 0.1,
}

export interface MuscleGroupChartPoint {
  group: MuscleGroup
  value: number
  rawValue: number
}

export const getMuscleGroupChartData = (
  workoutExercises: Pick<WorkoutDetailsExercise, 'slug' | 'sets'>[],
  exerciseLibrary: ExerciseLibraryItem[],
): MuscleGroupChartPoint[] => {
  const impactsBySlug = new Map<string, ExerciseLibraryItem[]>()

  for (const exercise of exerciseLibrary) {
    const impacts = impactsBySlug.get(exercise.slug) ?? []
    impacts.push(exercise)
    impactsBySlug.set(exercise.slug, impacts)
  }

  const scores = new Map<MuscleGroup, number>(MUSCLE_GROUPS.map((group) => [group, 0]))

  for (const workoutExercise of workoutExercises) {
    const impacts = impactsBySlug.get(workoutExercise.slug)

    if (!impacts) {
      continue
    }

    const completedSets = Math.max(workoutExercise.sets.length, 1)

    for (const impact of impacts) {
      const roleWeight = MUSCLE_ROLE_WEIGHTS[impact.role] ?? 0
      scores.set(impact.group, (scores.get(impact.group) ?? 0) + roleWeight * completedSets)
    }
  }

  const maxScore = Math.max(...scores.values(), 0)

  return MUSCLE_GROUPS.map((group) => {
    const score = scores.get(group) ?? 0

    return {
      group,
      value: maxScore > 0 ? Math.round((score / maxScore) * 100) : 0,
      rawValue: Math.round(score * 10) / 10,
    }
  })
}
