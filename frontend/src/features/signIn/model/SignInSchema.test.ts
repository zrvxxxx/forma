import { describe, expect, it } from 'vitest'

import { createSignInSchema } from './SignInSchema.js'

const t = (key: string) => key

describe('createSignInSchema', () => {
  it('accepts valid credentials', () => {
    const result = createSignInSchema(t).safeParse({
      login: 'egor',
      password: 'secret123',
    })

    expect(result.success).toBe(true)
  })

  it('rejects an empty login', () => {
    const result = createSignInSchema(t).safeParse({
      login: '',
      password: 'secret123',
    })

    expect(result.success).toBe(false)
  })

  it('rejects an empty password', () => {
    const result = createSignInSchema(t).safeParse({
      login: 'egor',
      password: '',
    })

    expect(result.success).toBe(false)
  })

  it('normalizes login to NFKC', () => {
    const input = 'e\u0301gor'
    const result = createSignInSchema(t).safeParse({
      login: input,
      password: 'secret123',
    })

    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.login).toBe(input.normalize('NFKC'))
    }
  })
})
