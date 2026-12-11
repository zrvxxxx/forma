import { act, renderHook } from '@testing-library/react'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'

import type { Exercise } from '@/entities/exercise/model/types'
import type { Workout } from '@/entities/workout/model/types'

import useWorkoutCreate from './useWorkoutCreate'

const createExercise = (overrides: Partial<Exercise> = {}): Exercise => ({
  id: 'exercise-1',
  name: 'Bench Press',
  slug: 'bench-press',
  timeMode: 'base',
  restTime: '03:00',
  isConfirmed: false,
  sets: [{ id: 'set-1', repetitions: null, weight: null, isConfirmed: false }],
  ...overrides,
})

const renderUseWorkoutCreate = (initialExercises: Exercise[] = []) => {
  return renderHook(() => {
    const [workout, setWorkout] = useState<Workout>({
      id: 'workout-1',
      name: '',
      date: '',
      review: '',
      nextNote: '',
      exercises: initialExercises,
    })
    const actions = useWorkoutCreate(setWorkout)

    return { exercises: workout.exercises, ...actions }
  })
}

describe('useWorkoutCreate', () => {
  it('setExercise appends a base exercise with default rest time and one empty set', () => {
    const { result } = renderUseWorkoutCreate()

    act(() => {
      result.current.setExercise({ name: 'Bench Press', slug: 'bench-press', timeMode: 'base' })
    })

    expect(result.current.exercises).toHaveLength(1)
    const [exercise] = result.current.exercises
    expect(exercise).toMatchObject({ name: 'Bench Press', timeMode: 'base', restTime: '03:00' })
    expect(exercise.id).toEqual(expect.any(String))
    expect(exercise.sets).toHaveLength(1)
    expect(exercise.sets[0]).not.toHaveProperty('restTime')
    expect(exercise.sets[0].id).toEqual(expect.any(String))
  })

  it('setExercise appends a custom exercise with rest time on its initial set', () => {
    const { result } = renderUseWorkoutCreate()

    act(() => {
      result.current.setExercise({ name: 'Plank', slug: 'plank', timeMode: 'custom' })
    })

    const [exercise] = result.current.exercises
    expect(exercise).not.toHaveProperty('restTime')
    expect(exercise.sets).toHaveLength(1)
    expect(exercise.sets[0]).toMatchObject({
      repetitions: null,
      weight: null,
      restTime: '03:00',
    })
  })

  it('setExercise keeps existing exercises and generates unique ids', () => {
    const { result } = renderUseWorkoutCreate([createExercise()])

    act(() => {
      result.current.setExercise({ name: 'Squat', slug: 'squat', timeMode: 'base' })
    })
    act(() => {
      result.current.setExercise({ name: 'Plank', slug: 'plank', timeMode: 'custom' })
    })

    expect(result.current.exercises.map((exercise) => exercise.name)).toEqual([
      'Bench Press',
      'Squat',
      'Plank',
    ])
    const ids = result.current.exercises.map((exercise) => exercise.id)
    expect(new Set(ids).size).toBe(3)
  })

  it('addSet appends a set without restTime to a base exercise', () => {
    const { result } = renderUseWorkoutCreate([createExercise()])

    act(() => {
      result.current.addSet(0)
    })

    const [exercise] = result.current.exercises
    expect(exercise.sets).toHaveLength(2)
    expect(exercise.sets[1]).toMatchObject({ repetitions: null, weight: null })
    expect(exercise.sets[1]).not.toHaveProperty('restTime')
    expect(exercise.sets[1].id).not.toBe(exercise.sets[0].id)
  })

  it('addSet appends a set with default rest time to a custom exercise', () => {
    const { result } = renderUseWorkoutCreate([
      createExercise({
        timeMode: 'custom',
        restTime: undefined,
        sets: [
          { id: 'set-1', repetitions: null, weight: null, restTime: '05:00', isConfirmed: false },
        ],
      }),
    ])

    act(() => {
      result.current.addSet(0)
    })

    const [exercise] = result.current.exercises
    expect(exercise.sets).toHaveLength(2)
    expect(exercise.sets[1]).toMatchObject({ repetitions: null, weight: null, restTime: '03:00' })
  })

  it('addSet updates only the target exercise', () => {
    const { result } = renderUseWorkoutCreate([
      createExercise({ id: 'exercise-1' }),
      createExercise({ id: 'exercise-2', name: 'Squat' }),
    ])

    act(() => {
      result.current.addSet(1)
    })

    expect(result.current.exercises[0].sets).toHaveLength(1)
    expect(result.current.exercises[1].sets).toHaveLength(2)
  })

  it('addSetValues fills the target set of a base exercise and drops restTime', () => {
    const second = createExercise({ id: 'exercise-2', name: 'Squat' })
    const { result } = renderUseWorkoutCreate([
      createExercise({
        id: 'exercise-1',
        sets: [
          { id: 'set-1', repetitions: null, weight: null, restTime: '05:00', isConfirmed: false },
          { id: 'set-2', repetitions: null, weight: null, isConfirmed: false },
        ],
      }),
      second,
    ])

    act(() => {
      result.current.addSetValues(10, 60, true, 0, 0)
    })

    expect(result.current.exercises[0].sets).toEqual([
      { id: 'set-1', repetitions: 10, weight: 60, isConfirmed: true, restTime: '05:00' },
      { id: 'set-2', repetitions: null, weight: null, isConfirmed: false },
    ])
    expect(result.current.exercises[1]).toEqual(second)
  })

  it('addSetValues keeps restTime of a custom set', () => {
    const { result } = renderUseWorkoutCreate([
      createExercise({
        timeMode: 'custom',
        restTime: undefined,
        sets: [
          { id: 'set-1', repetitions: null, weight: null, restTime: '05:00', isConfirmed: false },
        ],
      }),
    ])

    act(() => {
      result.current.addSetValues(8, 40, true, 0, 0)
    })

    expect(result.current.exercises[0].sets[0]).toEqual({
      id: 'set-1',
      repetitions: 8,
      weight: 40,
      isConfirmed: true,
      restTime: '05:00',
    })
  })

  it('deleteSet removes only the target set of the target exercise', () => {
    const second = createExercise({ id: 'exercise-2', name: 'Squat' })
    const { result } = renderUseWorkoutCreate([
      createExercise({
        id: 'exercise-1',
        sets: [
          { id: 'set-1', repetitions: null, weight: null, isConfirmed: false },
          { id: 'set-2', repetitions: null, weight: null, isConfirmed: false },
        ],
      }),
      second,
    ])

    act(() => {
      result.current.deleteSet(0, 0)
    })

    expect(result.current.exercises[0].sets.map((set) => set.id)).toEqual(['set-2'])
    expect(result.current.exercises[1]).toEqual(second)
  })

  it('deleteExercise removes only the target exercise', () => {
    const { result } = renderUseWorkoutCreate([
      createExercise(),
      createExercise({ id: 'exercise-2', name: 'Squat' }),
    ])

    act(() => {
      result.current.deleteExercise(0)
    })

    expect(result.current.exercises.map((exercise) => exercise.name)).toEqual(['Squat'])
  })

  it('setTime without a set index updates the exercise rest time only', () => {
    const { result } = renderUseWorkoutCreate([
      createExercise({
        sets: [{ id: 'set-1', repetitions: null, weight: null, isConfirmed: false }],
      }),
    ])
    const initialSets = result.current.exercises[0].sets

    act(() => {
      result.current.setTime('05:00', undefined, 0)
    })

    expect(result.current.exercises[0].restTime).toBe('05:00')
    expect(result.current.exercises[0].sets).toEqual(initialSets)
  })

  it('setTime with a set index updates the rest time of that set only', () => {
    const { result } = renderUseWorkoutCreate([
      createExercise({
        timeMode: 'custom',
        restTime: '01:00',
        sets: [
          { id: 'set-1', repetitions: null, weight: null, restTime: '03:00', isConfirmed: false },
          { id: 'set-2', repetitions: null, weight: null, restTime: '04:00', isConfirmed: false },
        ],
      }),
    ])

    act(() => {
      result.current.setTime('04:30', 1, 0)
    })

    expect(result.current.exercises[0].restTime).toBe('01:00')
    expect(result.current.exercises[0].sets.map((set) => set.restTime)).toEqual(['03:00', '04:30'])
  })
})
