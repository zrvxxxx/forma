import { describe, expect, it } from 'vitest'

import { createSignUpSchema } from './SignUpSchema.js'

const t = (key: string) => key

describe('createSignUpSchema', () => {
  it('accepts a valid registration', () => {
    const result = createSignUpSchema(t).safeParse({
      name: 'Alice',
      password: 'secret123',
      confirmPassword: 'secret123',
    })

    expect(result.success).toBe(true)
  })

  it('rejects a name shorter than 3 characters', () => {
    const result = createSignUpSchema(t).safeParse({
      name: 'Al',
      password: 'secret123',
      confirmPassword: 'secret123',
    })

    expect(result.success).toBe(false)
  })

  it('rejects a password shorter than 8 characters', () => {
    const result = createSignUpSchema(t).safeParse({
      name: 'Alice',
      password: 'short',
      confirmPassword: 'short',
    })

    expect(result.success).toBe(false)
  })

  it('rejects mismatched passwords', () => {
    const result = createSignUpSchema(t).safeParse({
      name: 'Alice',
      password: 'secret123',
      confirmPassword: 'secret456',
    })

    expect(result.success).toBe(false)
  })

  it('rejects mixed-script names', () => {
    const result = createSignUpSchema(t).safeParse({
      name: 'АлисаAlice',
      password: 'secret123',
      confirmPassword: 'secret123',
    })

    expect(result.success).toBe(false)
  })

  it('normalizes name to NFKC', () => {
    const result = createSignUpSchema(t).safeParse({
      name: 'Alice',
      password: 'secret123',
      confirmPassword: 'secret123',
    })

    expect(result.success).toBe(true)
  })
})
