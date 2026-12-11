import { describe, expect, it } from 'vitest'

import { createWorkoutDateSchema } from './WorkoutDateSchema.js'

const t = (key: string) => key

describe('createWorkoutDateSchema', () => {
  it('accepts a valid date', () => {
    const result = createWorkoutDateSchema(t).safeParse({
      day: '15',
      month: '01',
      year: '2024',
    })

    expect(result.success).toBe(true)
  })

  it('rejects a day with more than 2 digits', () => {
    const result = createWorkoutDateSchema(t).safeParse({
      day: '123',
      month: '01',
      year: '2024',
    })

    expect(result.success).toBe(false)
  })

  it('rejects a day out of range', () => {
    const result = createWorkoutDateSchema(t).safeParse({
      day: '0',
      month: '01',
      year: '2024',
    })

    expect(result.success).toBe(false)
  })

  it('rejects a month out of range', () => {
    const result = createWorkoutDateSchema(t).safeParse({
      day: '15',
      month: '13',
      year: '2024',
    })

    expect(result.success).toBe(false)
  })

  it('rejects a year that is not 4 digits', () => {
    const result = createWorkoutDateSchema(t).safeParse({
      day: '15',
      month: '01',
      year: '24',
    })

    expect(result.success).toBe(false)
  })

  it('rejects a non-existent date', () => {
    const result = createWorkoutDateSchema(t).safeParse({
      day: '31',
      month: '02',
      year: '2024',
    })

    expect(result.success).toBe(false)
  })

  it('accepts a leap year date', () => {
    const result = createWorkoutDateSchema(t).safeParse({
      day: '29',
      month: '02',
      year: '2024',
    })

    expect(result.success).toBe(true)
  })

  it('rejects a date in the future with a localized message', () => {
    const result = createWorkoutDateSchema(t).safeParse({
      day: '01',
      month: '01',
      year: '2100',
    })

    expect(result.success).toBe(false)

    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe('dateInFuture')
    }
  })
})
