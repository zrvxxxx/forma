import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('next/link', () => ({
  default: ({ children, ...props }: { children: React.ReactNode; href?: string }) => (
    <a {...props}>{children}</a>
  ),
}))

vi.mock('@/widgets/activityCalendar', () => ({
  default: () => <div data-testid="activity-calendar" />,
}))
vi.mock('@/widgets/exerciseProgress', () => ({
  default: () => <div data-testid="exercise-progress" />,
}))

import StatisticsPage from './StatisticsPage'

describe('StatisticsPage', () => {
  it('renders the page header, activity calendar and exercise progress', () => {
    render(<StatisticsPage />)

    expect(screen.getByRole('heading', { level: 1, name: 'Statistics' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back' })).toHaveAttribute('href', '/')
    expect(screen.getByTestId('activity-calendar')).toBeInTheDocument()
    expect(screen.getByTestId('exercise-progress')).toBeInTheDocument()
  })
})
