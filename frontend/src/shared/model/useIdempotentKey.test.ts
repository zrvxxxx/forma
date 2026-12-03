import { renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import useIdempotentKey from './useIdempotentKey'

describe('useIdempotentKey', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('generates a key once and keeps it across rerenders', () => {
    const randomUUID = vi.fn(() => 'uuid-1')
    vi.stubGlobal('crypto', { randomUUID })

    const { result, rerender } = renderHook(() => useIdempotentKey())

    expect(result.current).toBe('uuid-1')
    rerender()
    expect(result.current).toBe('uuid-1')
    expect(randomUUID).toHaveBeenCalledTimes(1)
  })

  it('returns a UUID by default', () => {
    const { result } = renderHook(() => useIdempotentKey())

    expect(result.current).toMatch(/^[0-9a-f-]{36}$/)
  })
})
