import { describe, expect, it } from 'vitest'

import { createRestTimeAddModalSchema } from './RestTimeAddModalSchema.js'

const t = (key: string) => key

describe('createRestTimeAddModalSchema', () => {
  it('accepts valid minutes and seconds', () => {
    const result = createRestTimeAddModalSchema(t).safeParse({
      minutes: '3',
      seconds: '30',
    })

    expect(result.success).toBe(true)
  })

  it('accepts zero', () => {
    const result = createRestTimeAddModalSchema(t).safeParse({
      minutes: '0',
      seconds: '0',
    })

    expect(result.success).toBe(true)
  })

  it('rejects non-digit minutes', () => {
    const result = createRestTimeAddModalSchema(t).safeParse({
      minutes: 'ab',
      seconds: '30',
    })

    expect(result.success).toBe(false)
  })

  it('rejects minutes above 59', () => {
    const result = createRestTimeAddModalSchema(t).safeParse({
      minutes: '60',
      seconds: '30',
    })

    expect(result.success).toBe(false)
  })

  it('rejects seconds above 59', () => {
    const result = createRestTimeAddModalSchema(t).safeParse({
      minutes: '3',
      seconds: '60',
    })

    expect(result.success).toBe(false)
  })

  it('rejects empty minutes', () => {
    const result = createRestTimeAddModalSchema(t).safeParse({
      minutes: '',
      seconds: '30',
    })

    expect(result.success).toBe(false)
  })
})
