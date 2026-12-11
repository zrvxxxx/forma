import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/widgets/workoutHistory/model/useWorkoutsQuery', () => ({
  default: () => ({
    data: [
      [
        {
          id: 'w-1',
          name: null,
          date: '2026-09-12',
          exercises: [],
        },
        {
          id: 'w-2',
          name: null,
          date: '2026-09-10',
          exercises: [],
        },
        {
          id: 'w-3',
          name: null,
          date: '2026-09-08',
          exercises: [],
        },
        {
          id: 'w-4',
          name: null,
          date: '2026-08-30',
          exercises: [],
        },
        {
          id: 'w-5',
          name: null,
          date: '2026-08-28',
          exercises: [],
        },
      ],
    ],
    fetchNextPage: vi.fn(),
    hasNextPage: false,
  }),
}))

import WorkoutHistory from './WorkoutHistory'

describe('WorkoutHistory', () => {
  it('renders history months with workout cards', () => {
    render(<WorkoutHistory />)

    expect(screen.getByRole('heading', { level: 2, name: 'September 2026' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'August 2026' })).toBeInTheDocument()
  })
})
