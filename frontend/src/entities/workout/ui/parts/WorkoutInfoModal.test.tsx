import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import type { Exercise } from '@/entities/exercise/model/types'

import type { Workout } from '../../model/types'

import WorkoutInfoModal from './WorkoutInfoModal'

vi.mock('@/features/deleteWorkout', () => ({
  default: () => <button type="button">Delete workout</button>,
}))

const setAllTime = vi.fn()

vi.mock('react', async (importOriginal) => {
  const actual = (await importOriginal()) as typeof import('react')
  return {
    ...actual,
    useState: (initial: unknown) => [initial, setAllTime],
  }
})

const workout: Workout = {
  id: 'workout-1',
  name: null,
  date: 'Fri, Sep 12',
  review: 'Felt strong today.',
  nextNote: 'Add 2.5 kg to bench press.',
  exercises: [
    {
      id: 'ex-1',
      name: 'Bench Press',
      timeMode: 'base',
      restTime: '180',
      isConfirmed: false,
      sets: [
        { id: 'set-1', repetitions: 10, weight: 80, restTime: '180', isConfirmed: false },
        { id: 'set-2', repetitions: 8, weight: 80, restTime: '180', isConfirmed: false },
        { id: 'set-3', repetitions: 6, weight: 85, restTime: '180', isConfirmed: false },
      ],
    },
  ] as Exercise[],
}

describe('WorkoutInfoModal', () => {
  it('renders modal with title, date, close button and sections', () => {
    const setIsActive = vi.fn()
    setAllTime.mockClear()
    render(<WorkoutInfoModal workout={workout} setIsActive={setIsActive} />)

    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(screen.getByText('Fri, Sep 12')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Delete workout' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 4, name: 'Exercises' })).toBeInTheDocument()
    expect(screen.getByText('Bench Press')).toBeInTheDocument()
    expect(screen.getAllByText('80 kg ×')).toHaveLength(2)
  })

  it('renders exercises and sets without rest time and omits empty notes', () => {
    const minimalWorkout: Workout = {
      id: 'workout-2',
      name: null,
      date: 'Mon, Sep 15',
      review: null,
      nextNote: null,
      exercises: [
        {
          id: 'ex-2',
          name: 'Plank',
          slug: 'plank',
          timeMode: 'custom',
          isConfirmed: false,
          sets: [
            { id: 'set-1', repetitions: 12, weight: null, isConfirmed: false },
            { id: 'set-2', repetitions: 15, weight: 0, isConfirmed: false },
          ],
        },
      ],
    }

    render(<WorkoutInfoModal workout={minimalWorkout} setIsActive={vi.fn()} />)

    expect(screen.getByText('Plank')).toBeInTheDocument()
    expect(screen.getByText('12 repetitions')).toBeInTheDocument()
    expect(screen.getByText('15 repetitions')).toBeInTheDocument()
    expect(screen.queryByText(/kg ×/)).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Next Session' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Review' })).not.toBeInTheDocument()
  })
})
