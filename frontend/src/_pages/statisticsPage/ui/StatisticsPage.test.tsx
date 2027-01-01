import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('next/link', () => ({
  default: ({ children, ...props }: { children: React.ReactNode; href?: string }) => (
    <a {...props}>{children}</a>
  ),
}))

vi.mock('@/widgets/activityCalendar', () => ({
  default: () => <div data-testid="activity-calendar" />,
  ActivityCalendarSkeleton: () => <div data-testid="activity-calendar-skeleton" />,
}))
vi.mock('@/widgets/exerciseProgress', () => ({
  default: () => <div data-testid="exercise-progress" />,
  ExerciseProgressSkeleton: () => <div data-testid="exercise-progress-skeleton" />,
}))

import StatisticsPage from './StatisticsPage'

describe('StatisticsPage', () => {
  it('renders the page header, activity calendar and exercise progress', async () => {
    render(<StatisticsPage />)

    expect(screen.getByRole('heading', { level: 1, name: 'Statistics' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back' })).toHaveAttribute('href', '/')
    expect(await screen.findByTestId('activity-calendar')).toBeInTheDocument()
    expect(await screen.findByTestId('exercise-progress')).toBeInTheDocument()
  })
})
