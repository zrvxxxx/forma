import { act, renderHook } from '@testing-library/react'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'

import type { Workout } from '@/entities/workout/model/types'

import useWorkoutNotes from './useWorkoutNotes'

const initialWorkout: Workout = {
  id: 'workout-1',
  name: 'Leg day',
  date: '2024-01-01',
  review: 'old review',
  nextNote: 'old note',
  exercises: [],
}

const renderNotes = () =>
  renderHook(() => {
    const [workout, setWorkout] = useState<Workout>(initialWorkout)
    const actions = useWorkoutNotes(setWorkout)

    return { workout, ...actions }
  })

describe('useWorkoutNotes', () => {
  it('sets the review text', () => {
    const { result } = renderNotes()

    act(() => result.current.setReview('new review'))

    expect(result.current.workout.review).toBe('new review')
  })

  it('sets the review to null when omitted', () => {
    const { result } = renderNotes()

    act(() => result.current.setReview())

    expect(result.current.workout.review).toBeNull()
  })

  it('sets the next note text', () => {
    const { result } = renderNotes()

    act(() => result.current.setNextNote('new note'))

    expect(result.current.workout.nextNote).toBe('new note')
  })

  it('sets the next note to null when omitted', () => {
    const { result } = renderNotes()

    act(() => result.current.setNextNote())

    expect(result.current.workout.nextNote).toBeNull()
  })

  it('does not touch other fields', () => {
    const { result } = renderNotes()

    act(() => result.current.setReview('new review'))

    expect(result.current.workout.name).toBe('Leg day')
    expect(result.current.workout.nextNote).toBe('old note')
  })
})
