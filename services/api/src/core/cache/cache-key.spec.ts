import { describe, expect, it } from 'vitest'

import { CacheKeys } from './cache-key.js'

describe('CacheKeys', () => {
  it('builds the exercises cache key without include', () => {
    expect(CacheKeys.exercises('en')).toBe('exercises:lang:en:include:none')
    expect(CacheKeys.exercises('ru')).toBe('exercises:lang:ru:include:none')
  })

  it('builds the exercises cache key with include', () => {
    expect(CacheKeys.exercises('en', 'groups')).toBe('exercises:lang:en:include:groups')
  })
})
