import { afterEach, describe, expect, it, vi } from 'vitest'

import { CacheService } from './cache.service.js'

describe('CacheService', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('returns undefined for a missing key', () => {
    const cache = new CacheService()

    expect(cache.get('missing')).toBeUndefined()
  })

  it('stores and retrieves a value', () => {
    const cache = new CacheService()

    cache.set('key', { a: 1 })

    expect(cache.get('key')).toEqual({ a: 1 })
  })

  it('deletes a value', () => {
    const cache = new CacheService()

    cache.set('key', 1)
    cache.del('key')

    expect(cache.get('key')).toBeUndefined()
  })

  it('keeps a value before the ttl elapses', () => {
    vi.useFakeTimers()
    const cache = new CacheService()

    cache.set('key', 1, 1000)
    vi.advanceTimersByTime(500)

    expect(cache.get('key')).toBe(1)
  })

  it('expires a value after the ttl', () => {
    vi.useFakeTimers()
    const cache = new CacheService()

    cache.set('key', 1, 1000)
    vi.advanceTimersByTime(1001)

    expect(cache.get('key')).toBeUndefined()
  })
})
