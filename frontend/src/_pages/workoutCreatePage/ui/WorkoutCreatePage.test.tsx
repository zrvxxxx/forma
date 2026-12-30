import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('next/link', () => ({
  default: ({ children, ...props }: { children: React.ReactNode; href?: string }) => (
    <a {...props}>{children}</a>
  ),
}))

vi.mock('@/features/createWorkout', () => ({
  default: () => <div data-testid="workout-create" />,
  WorkoutCreateSkeleton: () => <div data-testid="workout-create-skeleton" />,
}))

import WorkoutCreatePage from './WorkoutCreatePage'

describe('WorkoutCreatePage', () => {
  it('renders the page header and workout creation form', async () => {
    render(<WorkoutCreatePage />)

    expect(screen.getByRole('heading', { level: 1, name: 'New Workout' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back' })).toHaveAttribute('href', '/')
    expect(await screen.findByTestId('workout-create')).toBeInTheDocument()
  })
})
