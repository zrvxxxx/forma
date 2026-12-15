import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import type { Workout } from '../model/types'

import WorkoutCard from './WorkoutCard'

vi.mock('next/link', () => ({
  default: ({ children, ...props }: { children: React.ReactNode; href?: string }) => (
    <a {...props}>{children}</a>
  ),
}))

const workout: Workout = {
  id: 'workout-1',
  name: null,
  date: '2026-09-12',
  review: null,
  nextNote: null,
  exercises: [
    {
      id: 'ex-1',
      name: 'Push Day',
      slug: 'push-day',
      timeMode: 'base',
      restTime: '03:00',
      isConfirmed: false,
      sets: [{ id: 'set-1', repetitions: 10, weight: 60, restTime: '03:00', isConfirmed: false }],
    },
  ],
}

describe('WorkoutCard', () => {
  it('renders workout card as a link with date and chevron', () => {
    const { container } = render(<WorkoutCard workout={workout} />)

    const link = screen.getByRole('link')
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', '/workouts/workout-1')
    expect(screen.getByText('12')).toBeInTheDocument()
    expect(screen.getByText('Saturday')).toBeInTheDocument()
    expect(screen.queryByText('September')).not.toBeInTheDocument()
    expect(container.querySelector('svg')).not.toBeNull()
  })
})
