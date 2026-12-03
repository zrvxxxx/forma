import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import useWorkoutControls from './useWorkoutControls'

describe('useWorkoutControls', () => {
  it('exposes the four controls inactive by default', () => {
    const { result } = renderHook(() => useWorkoutControls())

    expect(result.current.controls.map((control) => control.slug)).toEqual([
      'workoutName',
      'workoutDate',
      'nextWorkout',
      'review',
    ])
    expect(result.current.controls.every((control) => !control.isActive)).toBe(true)
  })

  it('toggles only the clicked control', () => {
    const { result } = renderHook(() => useWorkoutControls())

    act(() => result.current.getControls('workoutName')?.onClick())

    expect(result.current.getControls('workoutName')?.isActive).toBe(true)
    expect(result.current.getControls('review')?.isActive).toBe(false)
  })

  it('toggles a control back off', () => {
    const { result } = renderHook(() => useWorkoutControls())

    act(() => result.current.getControls('review')?.onClick())
    act(() => result.current.getControls('review')?.onClick())

    expect(result.current.getControls('review')?.isActive).toBe(false)
  })

  it('returns null for an unknown slug', () => {
    const { result } = renderHook(() => useWorkoutControls())

    expect(result.current.getControls('unknown' as never)).toBeNull()
  })
})
