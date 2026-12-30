import { describe, expect, it } from 'vitest'

import { filterExercises } from './filterExercises'

const exercises = [
  { slug: 'bench-press', name: 'Жим лёжа' },
  { slug: 'squat', name: 'Приседания' },
  { slug: 'plank', name: 'Планка' },
]

describe('filterExercises', () => {
  it('returns all exercises for an empty query', () => {
    expect(filterExercises(exercises, '   ')).toEqual(exercises)
  })

  it('filters exercises case-insensitively by name', () => {
    expect(filterExercises(exercises, 'ПЛАН')).toEqual([{ slug: 'plank', name: 'Планка' }])
  })

  it('matches Russian names regardless of yo spelling', () => {
    expect(filterExercises(exercises, 'жим лежа')).toEqual([
      { slug: 'bench-press', name: 'Жим лёжа' },
    ])
  })

  it('returns an empty list when nothing matches', () => {
    expect(filterExercises(exercises, 'тяга')).toEqual([])
  })
})
