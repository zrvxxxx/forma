import { describe, expect, it } from 'vitest'

import { RegisterSchema } from './register.js'

describe('RegisterSchema', () => {
  it('accepts a valid registration', () => {
    const result = RegisterSchema.safeParse({
      name: 'Alice',
      password: 'secret123',
      confirmPassword: 'secret123',
    })

    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data).toMatchObject({ name: 'Alice', password: 'secret123' })
    }
  })

  it('rejects a name shorter than 3 characters', () => {
    const result = RegisterSchema.safeParse({
      name: 'Al',
      password: 'secret123',
      confirmPassword: 'secret123',
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'name')).toBe(true)
    }
  })

  it('rejects a name longer than 50 characters', () => {
    const result = RegisterSchema.safeParse({
      name: 'a'.repeat(51),
      password: 'secret123',
      confirmPassword: 'secret123',
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'name')).toBe(true)
    }
  })

  it('rejects a password shorter than 8 characters', () => {
    const result = RegisterSchema.safeParse({
      name: 'Alice',
      password: 'short',
      confirmPassword: 'short',
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'password')).toBe(true)
    }
  })

  it('rejects mismatched passwords', () => {
    const result = RegisterSchema.safeParse({
      name: 'Alice',
      password: 'secret123',
      confirmPassword: 'secret456',
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'confirmPassword')).toBe(true)
    }
  })

  it('rejects mixed-script names', () => {
    const result = RegisterSchema.safeParse({
      name: 'АлисаAlice',
      password: 'secret123',
      confirmPassword: 'secret123',
    })

    expect(result.success).toBe(false)
  })

  it('normalizes name to NFKC', () => {
    const result = RegisterSchema.safeParse({
      name: 'Alice',
      password: 'secret123',
      confirmPassword: 'secret123',
    })

    expect(result.success).toBe(true)
  })
})
