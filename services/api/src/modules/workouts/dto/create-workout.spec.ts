import { describe, expect, it } from 'vitest'

import { CreateWorkoutSchema } from './create-workout.js'
import type { CreateWorkout } from './create-workout.js'

const validWorkout: CreateWorkout = {
  name: null,
  date: '2024-01-15',
  review: null,
  nextNote: null,
  exercises: [
    {
      slug: 'squat',
      timeMode: 'base',
      restTime: '1:30' as any,
      sets: [
        { repetitions: 10, weight: 60, restTime: undefined },
        { repetitions: 8, weight: 70, restTime: undefined },
      ],
    },
  ],
}

describe('CreateWorkoutSchema', () => {
  it('accepts a valid workout', () => {
    const result = CreateWorkoutSchema.safeParse(validWorkout)

    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data).toMatchObject<CreateWorkout>({
        name: null,
        date: '2024-01-15',
        review: null,
        nextNote: null,
        exercises: [
          {
            slug: 'squat',
            timeMode: 'base',
            restTime: 90,
            sets: [
              { repetitions: 10, weight: 60, restTime: undefined },
              { repetitions: 8, weight: 70, restTime: undefined },
            ],
          },
        ],
      })
    }
  })

  it('transforms restTime m:ss to seconds', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      exercises: [
        {
          ...validWorkout.exercises[0],
          restTime: '5:05',
        },
      ],
    })

    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.exercises[0].restTime).toBe(305)
    }
  })

  it('rejects an empty exercises array', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      exercises: [],
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'exercises')).toBe(true)
    }
  })

  it('rejects more than 50 exercises', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      exercises: Array(51).fill(validWorkout.exercises[0]),
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'exercises')).toBe(true)
    }
  })

  it('rejects an empty slug', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      exercises: [{ ...validWorkout.exercises[0], slug: '' }],
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'exercises.0.slug')).toBe(true)
    }
  })

  it('rejects a slug longer than 50 characters', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      exercises: [{ ...validWorkout.exercises[0], slug: 'a'.repeat(51) }],
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'exercises.0.slug')).toBe(true)
    }
  })

  it('rejects an invalid timeMode', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      exercises: [{ ...validWorkout.exercises[0], timeMode: 'invalid' as const }],
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'exercises.0.timeMode')).toBe(
        true,
      )
    }
  })

  it('base mode requires exercise-level restTime', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      exercises: [{ ...validWorkout.exercises[0], restTime: undefined }],
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'exercises.0.restTime')).toBe(
        true,
      )
    }
  })

  it('base mode rejects restTime on sets', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      exercises: [
        {
          ...validWorkout.exercises[0],
          sets: [{ ...validWorkout.exercises[0].sets[0], restTime: '0:30' }],
        },
      ],
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(
        result.error.issues.some((i) => i.path.join('.') === 'exercises.0.sets.0.restTime'),
      ).toBe(true)
    }
  })

  it('custom mode rejects exercise-level restTime', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      exercises: [{ ...validWorkout.exercises[0], timeMode: 'custom' }],
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'exercises.0.restTime')).toBe(
        true,
      )
    }
  })

  it('custom mode requires restTime on every set', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      exercises: [
        {
          ...validWorkout.exercises[0],
          timeMode: 'custom',
          restTime: undefined,
          sets: [{ ...validWorkout.exercises[0].sets[0], restTime: undefined }],
        },
      ],
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(
        result.error.issues.some((i) => i.path.join('.') === 'exercises.0.sets.0.restTime'),
      ).toBe(true)
    }
  })

  it('rejects set repetitions less than 1', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      exercises: [
        {
          ...validWorkout.exercises[0],
          sets: [{ ...validWorkout.exercises[0].sets[0], repetitions: 0 }],
        },
      ],
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(
        result.error.issues.some((i) => i.path.join('.') === 'exercises.0.sets.0.repetitions'),
      ).toBe(true)
    }
  })

  it('rejects set repetitions greater than 32767', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      exercises: [
        {
          ...validWorkout.exercises[0],
          sets: [{ ...validWorkout.exercises[0].sets[0], repetitions: 32768 }],
        },
      ],
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(
        result.error.issues.some((i) => i.path.join('.') === 'exercises.0.sets.0.repetitions'),
      ).toBe(true)
    }
  })

  it('rejects non-integer set repetitions', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      exercises: [
        {
          ...validWorkout.exercises[0],
          sets: [{ ...validWorkout.exercises[0].sets[0], repetitions: 2.5 }],
        },
      ],
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(
        result.error.issues.some((i) => i.path.join('.') === 'exercises.0.sets.0.repetitions'),
      ).toBe(true)
    }
  })

  it('rejects negative set weight', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      exercises: [
        {
          ...validWorkout.exercises[0],
          sets: [{ ...validWorkout.exercises[0].sets[0], weight: -1 }],
        },
      ],
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(
        result.error.issues.some((i) => i.path.join('.') === 'exercises.0.sets.0.weight'),
      ).toBe(true)
    }
  })

  it('rejects set weight greater than 99999.99', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      exercises: [
        {
          ...validWorkout.exercises[0],
          sets: [{ ...validWorkout.exercises[0].sets[0], weight: 99999.99 + 0.01 }],
        },
      ],
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(
        result.error.issues.some((i) => i.path.join('.') === 'exercises.0.sets.0.weight'),
      ).toBe(true)
    }
  })

  it('rejects set weight with more than 2 decimals', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      exercises: [
        {
          ...validWorkout.exercises[0],
          sets: [{ ...validWorkout.exercises[0].sets[0], weight: 1.234 }],
        },
      ],
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(
        result.error.issues.some((i) => i.path.join('.') === 'exercises.0.sets.0.weight'),
      ).toBe(true)
    }
  })

  it('rejects invalid restTime format', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      exercises: [
        {
          ...validWorkout.exercises[0],
          restTime: 'invalid',
        },
      ],
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'exercises.0.restTime')).toBe(
        true,
      )
    }
  })

  it('rejects restTime greater than 59:59', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      exercises: [{ ...validWorkout.exercises[0], restTime: '60:00' }],
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'exercises.0.restTime')).toBe(
        true,
      )
    }
  })

  it('rejects an invalid date format', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      date: '15-01-2024',
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'date')).toBe(true)
    }
  })

  it('rejects a non-existent date', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      date: '2024-02-30',
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'date')).toBe(true)
    }
  })

  it('accepts review and nextNote as null', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      review: null,
      nextNote: null,
    })

    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.review).toBeNull()
      expect(result.data.nextNote).toBeNull()
    }
  })

  it('accepts review and nextNote as strings up to 500 chars', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      review: 'a'.repeat(500),
      nextNote: 'b'.repeat(500),
    })

    expect(result.success).toBe(true)
  })

  it('rejects review longer than 500 chars', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      review: 'a'.repeat(501),
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'review')).toBe(true)
    }
  })

  it('trims review and nextNote', () => {
    const result = CreateWorkoutSchema.safeParse({
      ...validWorkout,
      review: '  hello  ',
      nextNote: '  world  ',
    })

    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.review).toBe('hello')
      expect(result.data.nextNote).toBe('world')
    }
  })

  describe('name', () => {
    it('accepts null', () => {
      const result = CreateWorkoutSchema.safeParse({ ...validWorkout, name: null })

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data.name).toBeNull()
      }
    })

    it('accepts a non-empty name', () => {
      const result = CreateWorkoutSchema.safeParse({ ...validWorkout, name: 'Leg day' })

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data.name).toBe('Leg day')
      }
    })

    it('trims surrounding whitespace', () => {
      const result = CreateWorkoutSchema.safeParse({ ...validWorkout, name: '  Leg day  ' })

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data.name).toBe('Leg day')
      }
    })

    it('accepts a name of exactly 40 characters', () => {
      const result = CreateWorkoutSchema.safeParse({ ...validWorkout, name: 'a'.repeat(40) })

      expect(result.success).toBe(true)
    })

    it('rejects an empty name', () => {
      const result = CreateWorkoutSchema.safeParse({ ...validWorkout, name: '' })

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.join('.') === 'name')).toBe(true)
      }
    })

    it('rejects a whitespace-only name', () => {
      const result = CreateWorkoutSchema.safeParse({ ...validWorkout, name: '   ' })

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.join('.') === 'name')).toBe(true)
      }
    })

    it('rejects a name longer than 40 characters', () => {
      const result = CreateWorkoutSchema.safeParse({ ...validWorkout, name: 'a'.repeat(41) })

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.join('.') === 'name')).toBe(true)
      }
    })

    it('rejects a non-string name', () => {
      const result = CreateWorkoutSchema.safeParse({ ...validWorkout, name: 123 as never })

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.join('.') === 'name')).toBe(true)
      }
    })
  })
})
