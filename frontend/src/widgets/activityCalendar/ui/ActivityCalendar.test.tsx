import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import useMyWorkoutDatesQuery from '../model/useMyWorkoutDatesQuery'

import ActivityCalendar from './ActivityCalendar'

const translate = vi.hoisted(() => {
  const messages: Record<string, string> = {
    'activity.title': 'Activity',
    'activity.caption': 'Your workout activity',
    'activity.activeDays': '{count} active days',
    'activity.loadingText': 'Loading activity',
    'activity.metrics.totalActiveDays': 'Total active days',
    'activity.metrics.yearWorkouts': 'Workouts this year',
    'activity.metrics.averagePerWeek': 'Average per week',
    'activity.legend.less': 'Less',
    'activity.legend.more': 'More',
  }

  const t = (key: string, values?: Record<string, string | number>) => {
    const template = messages[key] ?? key

    return template.replace(/\{(\w+)\}/g, (_, name: string) => String(values?.[name] ?? ''))
  }

  return Object.assign(t, {
    raw: (key: string) => {
      if (key === 'activity.months') {
        return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      }

      if (key === 'activity.weekdays') {
        return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
      }

      return []
    },
  })
})

vi.mock('next-intl', () => ({ useTranslations: () => translate }))
vi.mock('next-themes', () => ({ useTheme: () => ({ resolvedTheme: 'dark' }) }))
vi.mock('react-activity-calendar', () => ({
  ActivityCalendar: ({
    data,
    blockSize,
    blockMargin,
  }: {
    data: { date: string }[]
    blockSize: number
    blockMargin: number
  }) => (
    <div
      data-testid="calendar"
      data-dates={data.map(({ date }) => date).join(',')}
      data-block-size={blockSize}
      data-block-margin={blockMargin}
    />
  ),
}))
vi.mock('../model/useMyWorkoutDatesQuery', () => ({ default: vi.fn() }))

const useMyWorkoutDatesQueryMock = vi.mocked(useMyWorkoutDatesQuery)

const dates = [
  { date: '2025-03-02' },
  { date: '2026-01-05' },
  { date: '2026-02-07' },
]

describe('ActivityCalendar', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    useMyWorkoutDatesQueryMock.mockReturnValue({ data: dates, isPending: false } as never)
  })

  it('shows a loading placeholder while activity is pending', () => {
    useMyWorkoutDatesQueryMock.mockReturnValue({ data: undefined, isPending: true } as never)

    render(<ActivityCalendar />)

    expect(screen.getByRole('heading', { level: 2, name: 'Activity' })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Loading activity')
    expect(screen.queryByTestId('calendar')).not.toBeInTheDocument()
  })

  it('renders metrics and the latest year by default', () => {
    render(<ActivityCalendar />)

    expect(screen.getByText('3 active days')).toBeInTheDocument()
    expect(screen.getByText('Total active days')).toBeInTheDocument()
    expect(screen.getByText('Workouts this year')).toBeInTheDocument()
    expect(screen.getByText('Average per week')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '2026' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: '2025' })).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByTestId('calendar')).toHaveAttribute(
      'data-dates',
      '2026-01-01,2026-01-05,2026-02-07,2026-12-31',
    )
  })

  it('switches the calendar to the selected year', () => {
    render(<ActivityCalendar />)

    fireEvent.click(screen.getByRole('button', { name: '2025' }))

    expect(screen.getByRole('button', { name: '2025' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: '2026' })).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByTestId('calendar')).toHaveAttribute(
      'data-dates',
      '2025-01-01,2025-03-02,2025-12-31',
    )
  })
})
