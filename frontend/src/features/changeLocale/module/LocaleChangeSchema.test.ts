import { describe, expect, it } from 'vitest'

import { LocaleChangeSchema } from './LocaleChangeSchema.js'

describe('LocaleChangeSchema', () => {
  it('accepts a valid locale', () => {
    const resultEn = LocaleChangeSchema.safeParse({ locale: 'en' })
    const resultRu = LocaleChangeSchema.safeParse({ locale: 'ru' })

    expect(resultEn.success).toBe(true)
    expect(resultRu.success).toBe(true)
  })

  it('rejects an invalid locale', () => {
    const result = LocaleChangeSchema.safeParse({ locale: 'fr' })

    expect(result.success).toBe(false)
  })
})
