import { describe, expect, it } from 'vitest'

import { CacheKeys } from './cache-key.js'

describe('CacheKeys', () => {
  it('builds the translations cache key for a language', () => {
    expect(CacheKeys.translations('en')).toBe('translations:lang=en')
    expect(CacheKeys.translations('ru')).toBe('translations:lang=ru')
  })
})
