import { describe, expect, it } from 'vitest'

import { createWorkoutNameSchema } from './WorkoutNameSchema'

const schema = createWorkoutNameSchema((key) => key)

describe('createWorkoutNameSchema', () => {
  it('accepts a name between 1 and 40 characters', () => {
    expect(schema.safeParse({ name: 'Leg day' }).success).toBe(true)
  })

  it('rejects an empty name', () => {
    const result = schema.safeParse({ name: '' })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('nameMin1')
    }
  })

  it('rejects a name longer than 40 characters', () => {
    const result = schema.safeParse({ name: 'a'.repeat(41) })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('nameMax40')
    }
  })
})
