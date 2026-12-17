import { describe, expect, it } from 'vitest'

import type { ExerciseLibraryItem } from '@/entities/exercise/model/types'

import { getMuscleGroupChartData } from './muscleGroupChartData'

const makeWorkoutExercise = (slug: string, sets: number) => ({
  slug,
  sets: Array.from({ length: sets }, (_, index) => ({
    id: String(index + 1),
    repetitions: 10,
    weight: null,
    restTime: 60,
  })),
})

const makeLibraryItem = (
  slug: string,
  group: ExerciseLibraryItem['group'],
  role: ExerciseLibraryItem['role'],
): ExerciseLibraryItem => ({ slug, name: slug, group, role })

describe('getMuscleGroupChartData', () => {
  it('returns all muscle groups in a stable order', () => {
    const data = getMuscleGroupChartData([], [])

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
    const data = getMuscleGroupChartData(
      [makeWorkoutExercise('bench-press', 2)],
      [
        makeLibraryItem('bench-press', 'chest', 'agonist'),
        makeLibraryItem('bench-press', 'arms', 'synergist'),
        makeLibraryItem('bench-press', 'shoulders', 'stabilizer'),
      ],
    )

    expect(data).toEqual([
      { group: 'chest', value: 100, rawValue: 2 },
      { group: 'back', value: 0, rawValue: 0 },
      { group: 'shoulders', value: 30, rawValue: 0.6 },
      { group: 'arms', value: 60, rawValue: 1.2 },
      { group: 'core', value: 0, rawValue: 0 },
      { group: 'legs', value: 0, rawValue: 0 },
    ])
  })

  it('ignores workout exercises missing from the library', () => {
    const data = getMuscleGroupChartData(
      [makeWorkoutExercise('unknown', 3)],
      [makeLibraryItem('squat', 'legs', 'agonist')],
    )

    expect(data.every((point) => point.value === 0 && point.rawValue === 0)).toBe(true)
  })

  it('aggregates multiple exercises for the same muscle group', () => {
    const data = getMuscleGroupChartData(
      [makeWorkoutExercise('bench-press', 1), makeWorkoutExercise('push-up', 1)],
      [
        makeLibraryItem('bench-press', 'chest', 'agonist'),
        makeLibraryItem('push-up', 'chest', 'agonist'),
        makeLibraryItem('push-up', 'core', 'stabilizer'),
      ],
    )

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
