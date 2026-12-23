import { describe, expect, it } from 'vitest'

import type { MuscleGroup, MuscleRole } from '@/entities/exercise/model/types'
import type { WorkoutExerciseGroup } from '@/entities/workout/model/types'

import { getMuscleGroupChartData } from './muscleGroupChartData'

const makeWorkoutExercise = (groups: WorkoutExerciseGroup[], sets: number) => ({
  groups,
  sets: Array.from({ length: sets }, (_, index) => ({
    id: String(index + 1),
    repetitions: 10,
    weight: null,
    restTime: 60,
  })),
})

describe('getMuscleGroupChartData', () => {
  it('returns all muscle groups in a stable order', () => {
    const data = getMuscleGroupChartData([])

    expect(data.map((point) => point.group)).toEqual([
      'chest',
      'back',
      'shoulders',
      'arms',
      'core',
      'legs',
    ])
  })

  it('weights muscle group impact by role and completed sets', () => {
    const data = getMuscleGroupChartData([
      makeWorkoutExercise(
        [
          { group: 'chest', role: 'agonist' },
          { group: 'arms', role: 'synergist' },
          { group: 'shoulders', role: 'stabilizer' },
        ],
        2,
      ),
    ])

    expect(data).toEqual([
      { group: 'chest', value: 100, rawValue: 2 },
      { group: 'back', value: 0, rawValue: 0 },
      { group: 'shoulders', value: 30, rawValue: 0.6 },
      { group: 'arms', value: 60, rawValue: 1.2 },
      { group: 'core', value: 0, rawValue: 0 },
      { group: 'legs', value: 0, rawValue: 0 },
    ])
  })

  it('returns zero values when no muscle groups are provided', () => {
    const data = getMuscleGroupChartData([makeWorkoutExercise([], 3)])

    expect(data.every((point) => point.value === 0 && point.rawValue === 0)).toBe(true)
  })

  it('uses a single set as the minimum and applies the antagonist weight', () => {
    const data = getMuscleGroupChartData([
      {
        groups: [{ group: 'back', role: 'antagonist' }],
        sets: [],
      },
    ])

    expect(data.find((point) => point.group === 'back')).toEqual({
      group: 'back',
      value: 100,
      rawValue: 0.1,
    })
  })

  it('ignores unknown muscle groups and roles', () => {
    const data = getMuscleGroupChartData([
      {
        groups: [
          { group: 'unknown' as MuscleGroup, role: 'agonist' },
          { group: 'chest', role: 'unknown' as MuscleRole },
        ],
        sets: [],
      },
    ])

    expect(data.every((point) => point.value === 0 && point.rawValue === 0)).toBe(true)
  })

  it('aggregates multiple exercises for the same muscle group', () => {
    const data = getMuscleGroupChartData([
      makeWorkoutExercise([{ group: 'chest', role: 'agonist' }], 1),
      makeWorkoutExercise(
        [
          { group: 'chest', role: 'agonist' },
          { group: 'core', role: 'stabilizer' },
        ],
        1,
      ),
    ])

    expect(data.find((point) => point.group === 'chest')).toEqual({
      group: 'chest',
      value: 100,
      rawValue: 2,
    })
    expect(data.find((point) => point.group === 'core')).toEqual({
      group: 'core',
      value: 15,
      rawValue: 0.3,
    })
  })
})
