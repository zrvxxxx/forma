import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { SetInputContext, useSetInputContext } from './SetInputContext'

describe('useSetInputContext', () => {
  it('throws when used outside the provider', () => {
    expect(() => renderHook(() => useSetInputContext())).toThrow('SetInputContext')
  })

  it('returns the context value inside the provider', () => {
    const value = {} as never
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <SetInputContext.Provider value={value}>{children}</SetInputContext.Provider>
    )

    const { result } = renderHook(() => useSetInputContext(), { wrapper })

    expect(result.current).toBe(value)
  })
})
