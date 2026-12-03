import { describe, expect, it } from 'vitest'

import { defaultLocale, locales } from './config'

describe('i18n config', () => {
  it('exposes the supported locales', () => {
    expect(locales).toEqual(['ru', 'en'])
  })

  it('defaults to english', () => {
    expect(defaultLocale).toBe('en')
  })
})
