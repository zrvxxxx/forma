import { describe, expect, it } from 'vitest'

import { GetSchema } from './get.js'
import type { Get } from './get.js'

describe('GetSchema', () => {
  it('accepts en and ru', () => {
    const en = GetSchema.safeParse({ lang: 'en' })
    const ru = GetSchema.safeParse({ lang: 'ru' })

    expect(en.success).toBe(true)
    expect(ru.success).toBe(true)
    if (en.success) {
      expect(en.data).toMatchObject<Get>({ lang: 'en' })
    }
  })

  it('rejects an unsupported language', () => {
    const result = GetSchema.safeParse({ lang: 'fr' })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'lang')).toBe(true)
    }
  })

  it('rejects a missing language', () => {
    const result = GetSchema.safeParse({})

    expect(result.success).toBe(false)
  })
})
