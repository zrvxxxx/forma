import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { Workout } from '@/entities/workout/model/types'

import useCreateWorkout from '../../model/useCreateWorkout'
import type { Controls, SlugTypes } from '../../model/useWorkoutControls'

import WorkoutCreateButton from './WorkoutCreateButton'

vi.mock('../../model/useCreateWorkout', () => ({ default: vi.fn() }))

const useCreateWorkoutMock = vi.mocked(useCreateWorkout)

const makeWorkout = (overrides: Partial<Workout> = {}): Workout => ({
  id: 'workout-1',
  name: 'Leg day',
  date: '2024-01-15',
  review: 'Solid',
  nextNote: 'More volume',
  exercises: [
    {
      id: 'ex-1',
      name: 'Squat',
      slug: 'squat',
      timeMode: 'base',
      restTime: '01:30',
      isConfirmed: true,
      sets: [{ id: 's1', repetitions: 10, weight: 60, isConfirmed: true }],
    },
  ],
  ...overrides,
})

const makeGetControls =
  (active: Partial<Record<SlugTypes, boolean>> = {}) =>
  (slug: SlugTypes): Controls => ({
    slug,
    isActive: active[slug] ?? false,
    onClick: vi.fn(),
  })

const renderButton = (workout: Workout, active: Partial<Record<SlugTypes, boolean>> = {}) =>
  render(<WorkoutCreateButton workout={workout} getControls={makeGetControls(active)} />)

describe('WorkoutCreateButton', () => {
  const onClick = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
    useCreateWorkoutMock.mockReturnValue({ error: false, onClick, isSubmitting: false })
  })

  it('submits a valid workout', async () => {
    const user = userEvent.setup()
    renderButton(makeWorkout())

    await user.click(screen.getByRole('button', { name: 'Create workout' }))

    expect(onClick).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('alert')).toBeNull()
  })

  it('requires a name when the name control is active', async () => {
    const user = userEvent.setup()
    renderButton(makeWorkout({ name: null }), { workoutName: true })

    await user.click(screen.getByRole('button', { name: 'Create workout' }))

    expect(screen.getByRole('alert')).toHaveTextContent('enterNameOrRemoveFlag')
    expect(onClick).not.toHaveBeenCalled()
  })

  it('requires a date when the date control is active', async () => {
    const user = userEvent.setup()
    renderButton(makeWorkout({ date: null }), { workoutDate: true })

    await user.click(screen.getByRole('button', { name: 'Create workout' }))

    expect(screen.getByRole('alert')).toHaveTextContent('enter your date or remove the flag')
  })

  it('requires a next note when the next workout control is active', async () => {
    const user = userEvent.setup()
    renderButton(makeWorkout({ nextNote: null }), { nextWorkout: true })

    await user.click(screen.getByRole('button', { name: 'Create workout' }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      'enter a note for the next workout or remove the flag',
    )
  })

  it('requires a review when the review control is active', async () => {
    const user = userEvent.setup()
    renderButton(makeWorkout({ review: null }), { review: true })

    await user.click(screen.getByRole('button', { name: 'Create workout' }))

    expect(screen.getByRole('alert')).toHaveTextContent('enter a review or remove the flag')
  })

  it('requires at least one exercise', async () => {
    const user = userEvent.setup()
    renderButton(makeWorkout({ exercises: [] }))

    await user.click(screen.getByRole('button', { name: 'Create workout' }))

    expect(screen.getByRole('alert')).toHaveTextContent('there must be at least one exercise')
  })

  it('requires at least one set per exercise', async () => {
    const user = userEvent.setup()
    const workout = makeWorkout()
    workout.exercises[0].sets = []
    renderButton(workout)

    await user.click(screen.getByRole('button', { name: 'Create workout' }))

    expect(screen.getByRole('alert')).toHaveTextContent('each exercise must have at least one set')
  })

  it('requires all sets to be confirmed', async () => {
    const user = userEvent.setup()
    const workout = makeWorkout()
    workout.exercises[0].sets[0].isConfirmed = false
    renderButton(workout)

    await user.click(screen.getByRole('button', { name: 'Create workout' }))

    expect(screen.getByRole('alert')).toHaveTextContent('confirm all existing sets')
  })

  it('requires all exercises to be confirmed', async () => {
    const user = userEvent.setup()
    const workout = makeWorkout()
    workout.exercises[0].isConfirmed = false
    renderButton(workout)

    await user.click(screen.getByRole('button', { name: 'Create workout' }))

    expect(screen.getByRole('alert')).toHaveTextContent('confirm all existing exercises')
  })

  it('shows the error returned by the hook', async () => {
    const user = userEvent.setup()
    useCreateWorkoutMock.mockReturnValue({
      error: 'Something went wrong',
      onClick,
      isSubmitting: false,
    })
    renderButton(makeWorkout())

    await user.click(screen.getByRole('button', { name: 'Create workout' }))

    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong')
  })

  it('shows the submitting label while the request is in flight', () => {
    useCreateWorkoutMock.mockReturnValue({ error: false, onClick, isSubmitting: true })
    renderButton(makeWorkout())

    expect(screen.getByRole('button', { name: 'creatingWorkout' })).toBeInTheDocument()
  })
})
