import { describe, expect, it } from 'vitest'

import { createExerciseAddModalSchema } from './ExerciseAddModalSchema.js'

const t = (key: string) => key

describe('createExerciseAddModalSchema', () => {
  it('accepts a valid base exercise', () => {
    const result = createExerciseAddModalSchema(t).safeParse({
      name: 'Squat',
      timeMode: 'base',
    })

    expect(result.success).toBe(true)
  })

  it('accepts a valid custom exercise', () => {
    const result = createExerciseAddModalSchema(t).safeParse({
      name: 'Squat',
      timeMode: 'custom',
    })

    expect(result.success).toBe(true)
  })

  it('rejects an empty name', () => {
    const result = createExerciseAddModalSchema(t).safeParse({
      name: '',
      timeMode: 'base',
    })

    expect(result.success).toBe(false)
  })

  it('rejects an invalid timeMode', () => {
    const result = createExerciseAddModalSchema(t).safeParse({
      name: 'Squat',
      timeMode: 'invalid' as 'base' | 'custom',
    })

    expect(result.success).toBe(false)
  })
})
