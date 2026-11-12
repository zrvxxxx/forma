import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/widgets/workoutHistory/model/useWorkoutsQuery', () => ({
  default: () => ({
    data: {
      pages: [
        [
          {
            id: 'w-1',
            date: '2026-09-12',
            exercises: [],
          },
          {
            id: 'w-2',
            date: '2026-09-10',
            exercises: [],
          },
          {
            id: 'w-3',
            date: '2026-09-08',
            exercises: [],
          },
          {
            id: 'w-4',
            date: '2026-08-30',
            exercises: [],
          },
          {
            id: 'w-5',
            date: '2026-08-28',
            exercises: [],
          },
        ],
      ],
    },
    fetchNextPage: vi.fn(),
    hasNextPage: false,
  }),
}))

import WorkoutHistory from './WorkoutHistory'

describe('WorkoutHistory', () => {
  it('renders history months with workout cards', () => {
    render(<WorkoutHistory />)

    expect(screen.getByRole('heading', { level: 2, name: '2026-09' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: '2026-08' })).toBeInTheDocument()
  })
})
