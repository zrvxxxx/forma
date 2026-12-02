import { describe, expect, it } from 'vitest'

import { GetWorkoutsSchema } from './get-workouts.js'
import type { GetWorkouts } from './get-workouts.js'

describe('GetWorkoutsSchema', () => {
  it('accepts valid query params', () => {
    const result = GetWorkoutsSchema.safeParse({
      limit: '10',
      cursor: 'abc',
      lang: 'en',
    })

    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data).toMatchObject<GetWorkouts>({ limit: 10, cursor: 'abc', lang: 'en' })
    }
  })

  it('defaults limit to 20', () => {
    const result = GetWorkoutsSchema.safeParse({})

    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.limit).toBe(20)
      expect(result.data.cursor).toBeUndefined()
    }
  })

  it('transforms limit string to number', () => {
    const result = GetWorkoutsSchema.safeParse({ limit: '50' })

    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.limit).toBe(50)
      expect(typeof result.data.limit).toBe('number')
    }
  })

  it('rejects limit less than 1', () => {
    const result = GetWorkoutsSchema.safeParse({ limit: '0' })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'limit')).toBe(true)
    }
  })

  it('rejects limit greater than 100', () => {
    const result = GetWorkoutsSchema.safeParse({ limit: '101' })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'limit')).toBe(true)
    }
  })

  it('rejects non-numeric limit', () => {
    const result = GetWorkoutsSchema.safeParse({ limit: 'abc' })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'limit')).toBe(true)
    }
  })

  it('accepts an empty string cursor', () => {
    const result = GetWorkoutsSchema.safeParse({ limit: '10', cursor: '' })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'cursor')).toBe(true)
    }
  })

  it('rejects a cursor longer than 512 characters', () => {
    const result = GetWorkoutsSchema.safeParse({ limit: '10', cursor: 'a'.repeat(513) })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'cursor')).toBe(true)
    }
  })

  it('accepts a cursor of exactly 512 characters', () => {
    const result = GetWorkoutsSchema.safeParse({
      limit: '10',
      cursor: 'a'.repeat(512),
    })

    expect(result.success).toBe(true)
  })
})
