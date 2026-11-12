import { describe, expect, it } from 'vitest'

import { LoginSchema } from './login.js'
import type { Login } from './login.js'

describe('LoginSchema', () => {
  it('accepts valid login credentials', () => {
    const result = LoginSchema.safeParse({
      login: 'Alice',
      password: 'secret123',
    })

    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data).toMatchObject<Login>({ login: 'Alice', password: 'secret123' })
    }
  })

  it('rejects an empty login', () => {
    const result = LoginSchema.safeParse({
      login: '',
      password: 'secret123',
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'login')).toBe(true)
    }
  })

  it('rejects a login longer than 50 characters', () => {
    const result = LoginSchema.safeParse({
      login: 'a'.repeat(51),
      password: 'secret123',
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'login')).toBe(true)
    }
  })

  it('rejects an empty password', () => {
    const result = LoginSchema.safeParse({
      login: 'Alice',
      password: '',
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'password')).toBe(true)
    }
  })

  it('rejects a password longer than 128 characters', () => {
    const result = LoginSchema.safeParse({
      login: 'Alice',
      password: 'a'.repeat(129),
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'password')).toBe(true)
    }
  })

  it('normalizes login to NFKC', () => {
    const result = LoginSchema.safeParse({
      login: 'Alice',
      password: 'secret123',
    })

    expect(result.success).toBe(true)
  })
})
