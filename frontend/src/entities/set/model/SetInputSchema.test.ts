import { describe, expect, it } from 'vitest'

import { createSetInputSchema } from './SetInputSchema.js'

const t = (key: string) => key

describe('createSetInputSchema', () => {
  it('accepts repetitions and weight', () => {
    const result = createSetInputSchema(t).safeParse({ input: '10!60' })

    expect(result.success).toBe(true)
  })

  it('accepts repetitions only', () => {
    const result = createSetInputSchema(t).safeParse({ input: '10' })

    expect(result.success).toBe(true)
  })

  it('accepts weight only', () => {
    const result = createSetInputSchema(t).safeParse({ input: '!60' })

    expect(result.success).toBe(true)
  })

  it('rejects an empty input', () => {
    const result = createSetInputSchema(t).safeParse({ input: '' })

    expect(result.success).toBe(false)
  })

  it('rejects invalid characters', () => {
    const result = createSetInputSchema(t).safeParse({ input: '10!60!abc' })

    expect(result.success).toBe(false)
  })

  it('rejects more than two dots', () => {
    const result = createSetInputSchema(t).safeParse({ input: '1.2.3.4' })

    expect(result.success).toBe(false)
  })

  it('rejects an exclamation mark without digits', () => {
    const result = createSetInputSchema(t).safeParse({ input: '!' })

    expect(result.success).toBe(false)
  })
})
