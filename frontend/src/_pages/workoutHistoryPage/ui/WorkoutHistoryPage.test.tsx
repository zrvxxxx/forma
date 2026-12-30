import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('next/link', () => ({
  default: ({ children, ...props }: { children: React.ReactNode; href?: string }) => (
    <a {...props}>{children}</a>
  ),
}))

vi.mock('@/widgets/workoutHistory', () => ({
  default: () => <div data-testid="workout-history" />,
  WorkoutHistorySkeleton: () => <div data-testid="workout-history-skeleton" />,
}))

import WorkoutHistoryPage from './WorkoutHistoryPage'

describe('WorkoutHistoryPage', () => {
  it('renders the page header and workout history', async () => {
    render(<WorkoutHistoryPage />)

    expect(screen.getByRole('heading', { level: 1, name: 'History' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back' })).toHaveAttribute('href', '/')
    expect(await screen.findByTestId('workout-history')).toBeInTheDocument()
  })
})
