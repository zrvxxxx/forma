import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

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

const dates = [{ date: '2025-03-02' }, { date: '2026-01-05' }, { date: '2026-02-07' }]

describe('ActivityCalendar', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    useMyWorkoutDatesQueryMock.mockReturnValue({ data: dates, isPending: false } as never)
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('shows a skeleton while activity is pending', () => {
    useMyWorkoutDatesQueryMock.mockReturnValue({ data: undefined, isPending: true } as never)

    render(<ActivityCalendar />)

    const status = screen.getByRole('status', { name: 'Loading activity' })
    expect(status.querySelector('.skeleton')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 2, name: 'Activity' })).not.toBeInTheDocument()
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

  it('renders an empty calendar when there are no workout dates', () => {
    useMyWorkoutDatesQueryMock.mockReturnValue({ data: [], isPending: false } as never)

    render(<ActivityCalendar />)

    expect(screen.getByText('0 active days')).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.getByTestId('calendar')).toHaveAttribute('data-dates', '')
  })

  it('does not duplicate the first and last day of the active year', () => {
    useMyWorkoutDatesQueryMock.mockReturnValue({
      data: [{ date: '2026-01-01' }, { date: '2026-12-31' }],
      isPending: false,
    } as never)

    render(<ActivityCalendar />)

    expect(screen.getByTestId('calendar')).toHaveAttribute('data-dates', '2026-01-01,2026-12-31')
  })

  it('splits the calendar into two half-year periods on mobile', () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn((query: string) => ({
        matches: query === '(max-width: 639px)',
        media: query,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    )

    render(<ActivityCalendar />)

    const calendars = screen.getAllByTestId('calendar')
    expect(calendars).toHaveLength(2)
    expect(calendars[0]).toHaveAttribute(
      'data-dates',
      '2026-01-01,2026-01-05,2026-02-07,2026-06-30',
    )
    expect(calendars[1]).toHaveAttribute('data-dates', '2026-07-01,2026-12-31')
  })

  it('updates the calendar scale when its container is resized', () => {
    let width = 200
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(() => width)
    let callback: ResizeObserverCallback | undefined
    const observe = vi.fn()

    class ResizeObserverMock {
      constructor(cb: ResizeObserverCallback) {
        callback = cb
      }

      observe = observe
      unobserve = vi.fn()
      disconnect = vi.fn()
    }

    vi.stubGlobal('ResizeObserver', ResizeObserverMock)
    render(<ActivityCalendar />)

    const calendar = screen.getByTestId('calendar')
    expect(observe).toHaveBeenCalledTimes(1)
    expect(calendar).toHaveAttribute('data-block-size', '5')
    expect(calendar).toHaveAttribute('data-block-margin', '1')

    width = 300
    act(() => callback?.([], {} as ResizeObserver))
    expect(calendar).toHaveAttribute('data-block-size', '8')
    expect(calendar).toHaveAttribute('data-block-margin', '2')

    width = 500
    act(() => callback?.([], {} as ResizeObserver))
    expect(calendar).toHaveAttribute('data-block-size', '8')
    expect(calendar).toHaveAttribute('data-block-margin', '2')

    width = 640
    act(() => callback?.([], {} as ResizeObserver))
    expect(calendar).toHaveAttribute('data-block-size', '9')
    expect(calendar).toHaveAttribute('data-block-margin', '2')

    width = 900
    act(() => callback?.([], {} as ResizeObserver))
    expect(calendar).toHaveAttribute('data-block-size', '11')
    expect(calendar).toHaveAttribute('data-block-margin', '3')

    act(() => callback?.([], {} as ResizeObserver))
    expect(calendar).toHaveAttribute('data-block-size', '11')

    width = 50
    act(() => callback?.([], {} as ResizeObserver))
    expect(calendar).toHaveAttribute('data-block-size', '4')
    expect(calendar).toHaveAttribute('data-block-margin', '1')

    vi.stubGlobal('ResizeObserver', undefined)
  })
})
