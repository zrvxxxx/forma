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

  it('accepts decimal weight with up to two fractional digits', () => {
    const result = createSetInputSchema(t).safeParse({ input: '10!60.25' })

    expect(result.success).toBe(true)
  })

  it.each(['0', '32768'])('rejects repetitions outside the allowed range: %s', (input) => {
    const result = createSetInputSchema(t).safeParse({ input })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.map(({ message }) => message)).toContain('repetitionsRange')
    }
  })

  it('rejects fractional repetitions', () => {
    const result = createSetInputSchema(t).safeParse({ input: '1.5' })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.map(({ message }) => message)).toContain('invalidRepetitions')
    }
  })

  it('rejects weight with more than two fractional digits', () => {
    const result = createSetInputSchema(t).safeParse({ input: '10!60.123' })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.map(({ message }) => message)).toContain('invalidWeightFormat')
    }
  })

  it('rejects weight above the allowed range', () => {
    const result = createSetInputSchema(t).safeParse({ input: '10!100000' })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.map(({ message }) => message)).toContain('weightRange')
    }
  })
})
