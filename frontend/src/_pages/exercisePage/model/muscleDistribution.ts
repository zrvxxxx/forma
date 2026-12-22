import { MUSCLE_ROLES } from '@/entities/exercise/model/types'
import type { MuscleGroup, MuscleRole } from '@/entities/exercise/model/types'

import type { ExerciseMuscle } from './types'

export const MUSCLE_ROLE_WEIGHTS: Record<MuscleRole, number> = {
  agonist: 1,
  synergist: 0.6,
  stabilizer: 0.3,
  antagonist: 0.1,
}

export interface MuscleGroupStat {
  group: MuscleGroup
  count: number
  percent: number
}

export interface MuscleRoleStat {
  role: MuscleRole
  muscles: ExerciseMuscle[]
  count: number
  percent: number
}

export const getMuscleGroupDistribution = (muscles: ExerciseMuscle[]): MuscleGroupStat[] => {
  const groups = new Map<MuscleGroup, { score: number; count: number }>()

  for (const muscle of muscles) {
    const current = groups.get(muscle.group) ?? { score: 0, count: 0 }

    groups.set(muscle.group, {
      score: current.score + MUSCLE_ROLE_WEIGHTS[muscle.role],
      count: current.count + 1,
    })
  }

  const totalScore = [...groups.values()].reduce((total, group) => total + group.score, 0)

  return [...groups.entries()]
    .map(([group, { score, count }]) => ({ group, score, count }))
    .sort((first, second) => second.score - first.score)
    .map(({ group, score, count }) => ({
      group,
      count,
      percent: totalScore > 0 ? Math.round((score / totalScore) * 100) : 0,
    }))
}

export const getMuscleRoleDistribution = (muscles: ExerciseMuscle[]): MuscleRoleStat[] => {
  const total = muscles.length

  return MUSCLE_ROLES.map((role) => {
    const roleMuscles = muscles.filter((muscle) => muscle.role === role)

    return {
      role,
      muscles: roleMuscles,
      count: roleMuscles.length,
      percent: total > 0 ? Math.round((roleMuscles.length / total) * 100) : 0,
    }
  }).filter((stat) => stat.count > 0)
}
