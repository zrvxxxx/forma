import { describe, expect, it } from 'vitest'

import { getMuscleGroupDistribution, getMuscleRoleDistribution } from './muscleDistribution'
import type { ExerciseMuscle } from './types'

const muscles: ExerciseMuscle[] = [
  { slug: 'rectus-femoris', name: 'Rectus femoris', group: 'legs', role: 'agonist' },
  { slug: 'vastus-lateralis', name: 'Vastus lateralis', group: 'legs', role: 'agonist' },
  { slug: 'vastus-medialis', name: 'Vastus medialis', group: 'legs', role: 'agonist' },
  { slug: 'vastus-intermedius', name: 'Vastus intermedius', group: 'legs', role: 'agonist' },
  { slug: 'gluteus-maximus', name: 'Gluteus maximus', group: 'legs', role: 'agonist' },
  { slug: 'adductor-magnus', name: 'Adductor magnus', group: 'legs', role: 'synergist' },
  { slug: 'biceps-femoris', name: 'Biceps femoris', group: 'legs', role: 'synergist' },
  { slug: 'semitendinosus', name: 'Semitendinosus', group: 'legs', role: 'synergist' },
  { slug: 'semimembranosus', name: 'Semimembranosus', group: 'legs', role: 'synergist' },
  { slug: 'soleus', name: 'Soleus', group: 'legs', role: 'stabilizer' },
  { slug: 'erector-spinae', name: 'Erector spinae', group: 'back', role: 'stabilizer' },
  { slug: 'rectus-abdominis', name: 'Rectus abdominis', group: 'core', role: 'stabilizer' },
  {
    slug: 'transversus-abdominis',
    name: 'Transversus abdominis',
    group: 'core',
    role: 'stabilizer',
  },
]

describe('muscleDistribution', () => {
  it('calculates the weighted distribution by muscle group', () => {
    expect(getMuscleGroupDistribution(muscles)).toEqual([
      { group: 'legs', count: 10, percent: 90 },
      { group: 'core', count: 2, percent: 7 },
      { group: 'back', count: 1, percent: 3 },
    ])
  })

  it('groups muscles by role and skips empty roles', () => {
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
