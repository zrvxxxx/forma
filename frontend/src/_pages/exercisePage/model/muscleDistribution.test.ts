import { describe, expect, it } from 'vitest'

import { getMockExercise } from './mockExercise'
import { getMuscleGroupDistribution, getMuscleRoleDistribution } from './muscleDistribution'

describe('muscleDistribution', () => {
  it('calculates the weighted distribution by muscle group', () => {
    const { muscles } = getMockExercise('en')

    expect(getMuscleGroupDistribution(muscles)).toEqual([
      { group: 'legs', count: 10, percent: 90 },
      { group: 'core', count: 2, percent: 7 },
      { group: 'back', count: 1, percent: 3 },
    ])
  })

  it('groups muscles by role and skips empty roles', () => {
    const { muscles } = getMockExercise('en')

    const stats = getMuscleRoleDistribution(muscles)

    expect(stats.map(({ role, count, percent }) => ({ role, count, percent }))).toEqual([
      { role: 'agonist', count: 5, percent: 38 },
      { role: 'synergist', count: 4, percent: 31 },
      { role: 'stabilizer', count: 4, percent: 31 },
    ])
    expect(stats[0].muscles.map((muscle) => muscle.name)).toEqual([
      'Rectus femoris',
      'Vastus lateralis',
      'Vastus medialis',
      'Vastus intermedius',
      'Gluteus maximus',
    ])
  })

  it('returns empty distributions for an empty muscle list', () => {
    expect(getMuscleGroupDistribution([])).toEqual([])
    expect(getMuscleRoleDistribution([])).toEqual([])
  })
})
