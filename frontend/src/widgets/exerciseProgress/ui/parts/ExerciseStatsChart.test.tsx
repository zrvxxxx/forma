import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import type { ExerciseHistorySession } from '../../model/exerciseChartData'
import useMyExerciseHistoryQuery from '../../model/useMyExerciseHistoryQuery'
import useMyExercisesQuery from '../../model/useMyExercisesQuery'

import ExerciseStatsChart from './ExerciseStatsChart'

const translate = vi.hoisted(() => {
  const messages: Record<string, string> = {
    'chart.loadingTitle': 'Loading statistics',
    'chart.loadingText': 'Please wait while the exercise history is loading.',
    'chart.emptyTitle': 'Exercise statistics',
    'chart.emptyText': 'Choose an exercise above.',
    'chart.notEnoughTitle': 'Not enough data',
    'chart.notEnoughText': 'Complete the exercise on at least 5 different days.',
    'chart.caption': '{count} workouts in history',
    'chart.filters.workoutNameLabel': 'Workout name',
    'chart.filters.allWorkoutNames': 'All workouts',
    'chart.filters.weekdaysLabel': 'Days of week',
    'chart.filters.allWeekdays': 'All days',
    'chart.filters.weekdayShort.monday': 'Mon',
    'chart.filters.weekdayShort.tuesday': 'Tue',
    'chart.filters.weekdayShort.wednesday': 'Wed',
    'chart.filters.weekdayShort.thursday': 'Thu',
    'chart.filters.weekdayShort.friday': 'Fri',
    'chart.filters.weekdayShort.saturday': 'Sat',
    'chart.filters.weekdayShort.sunday': 'Sun',
    'chart.filters.weekdayFull.monday': 'Monday',
    'chart.filters.weekdayFull.tuesday': 'Tuesday',
    'chart.filters.weekdayFull.wednesday': 'Wednesday',
    'chart.filters.weekdayFull.thursday': 'Thursday',
    'chart.filters.weekdayFull.friday': 'Friday',
    'chart.filters.weekdayFull.saturday': 'Saturday',
    'chart.filters.weekdayFull.sunday': 'Sunday',
    'chart.filters.notEnoughForFilters':
      'Fewer than 5 workout days match the selected filters. Change the filters or show all workouts and days.',
    'chart.periodLabel': 'Statistics period',
    'chart.periods.month': 'Month',
    'chart.periods.halfYear': 'Half-year',
    'chart.periods.year': 'Year',
    'chart.metrics.sessions': 'Sessions',
    'chart.metrics.weightValue': '{value} kg',
    'chart.metrics.bestWeight': 'Best weight',
    'chart.metrics.efficiencyValue': '{value}%',
    'chart.metrics.averageEfficiency': 'Average efficiency',
    'chart.series.repetitions': 'Repetitions',
    'chart.series.weight': 'Weight',
    'chart.series.efficiency': 'Efficiency',
    'chart.series.time': 'Time',
    'chart.descriptions.repetitions': 'Repetitions description',
    'chart.descriptions.weight': 'Weight description',
    'chart.descriptions.efficiency': 'Efficiency description',
    'chart.descriptions.time': 'Time description',
    'chart.legendHint': 'Legend hint',
    'chart.legendLabel': 'Chart series',
    'chart.noDataForPeriod': 'No data for the selected period',
    'chart.periodRequirements.halfYear': 'Half-year statistics requires more than 30 workout days.',
    'chart.periodRequirements.year':
      'Yearly statistics requires more than half a year — at least 184 workout days.',
  }

  return (key: string, values?: Record<string, string | number>) => {
    const template = messages[key] ?? key

    return template.replace(/\{(\w+)\}/g, (_, name: string) => String(values?.[name] ?? ''))
  }
})

vi.mock('next-intl', () => ({
  useTranslations: () => translate,
}))

vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  LineChart: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="line-chart">{children}</div>
  ),
  CartesianGrid: () => null,
  XAxis: ({ dataKey }: { dataKey: string }) => <div data-testid={`xaxis-${dataKey}`} />,
  YAxis: ({ yAxisId, hide }: { yAxisId: string; hide?: boolean }) =>
    hide ? null : <div data-testid={`yaxis-${yAxisId}`} />,
  Tooltip: () => null,
  Line: ({ dataKey, hide, name }: { dataKey: string; hide?: boolean; name?: string }) => (
    <div data-testid={`line-${dataKey}`} data-hidden={String(Boolean(hide))} data-name={name} />
  ),
}))

vi.mock('../../model/useMyExercisesQuery', () => ({
  default: vi.fn(),
}))
vi.mock('../../model/useMyExerciseHistoryQuery', () => ({
  default: vi.fn(),
}))

const useMyExercisesQueryMock = vi.mocked(useMyExercisesQuery)
const useMyExerciseHistoryQueryMock = vi.mocked(useMyExerciseHistoryQuery)

const DAY = 24 * 60 * 60 * 1000

const daysAgo = (days: number) => new Date(Date.now() - days * DAY).toISOString().slice(0, 10)

const makeSession = (
  date: string,
  weight: number | null,
  repetitions: number,
  restTime = 60,
  name: string | null = null,
): ExerciseHistorySession => ({
  date,
  restType: 'base',
  restTime,
  name,
  sets: [{ weight, repetitions, restTime }],
})

const makeSessions = (
  days: number[],
  weight: number | null,
  repetitions: number,
  name: string | null = null,
) => days.map((day) => makeSession(daysAgo(day), weight, repetitions, 60, name))

const renderChart = (slug = 'squat') => render(<ExerciseStatsChart slug={slug} />)

describe('ExerciseStatsChart', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  beforeEach(() => {
    vi.clearAllMocks()
    useMyExercisesQueryMock.mockReturnValue({
      data: [{ slug: 'squat', name: 'Squat' }],
      isPending: false,
    } as never)
    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: [],
      isPending: false,
    } as never)
  })

  it('shows a skeleton while history is pending', () => {
    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: undefined,
      isPending: true,
    } as never)

    renderChart()

    const status = screen.getByRole('status', { name: 'Loading statistics' })
    expect(status.querySelector('.skeleton')).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { level: 2, name: 'Loading statistics' }),
    ).not.toBeInTheDocument()
    expect(screen.queryByTestId('line-chart')).not.toBeInTheDocument()
  })

  it('shows a skeleton while the exercise library is pending', () => {
    useMyExercisesQueryMock.mockReturnValue({
      data: undefined,
      isPending: true,
    } as never)

    renderChart('')

    const status = screen.getByRole('status', { name: 'Loading statistics' })
    expect(status.querySelector('.skeleton')).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { level: 2, name: 'Loading statistics' }),
    ).not.toBeInTheDocument()
  })

  it('shows the empty placeholder when no exercise is selected', () => {
    renderChart('')

    expect(
      screen.getByRole('heading', { level: 2, name: 'Exercise statistics' }),
    ).toBeInTheDocument()
    expect(screen.queryByText('Not enough data')).not.toBeInTheDocument()
  })

  it('shows the not-enough-data message for an empty history array', () => {
    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: [],
      isPending: false,
    } as never)

    renderChart()

    expect(screen.getByRole('heading', { level: 2, name: 'Not enough data' })).toBeInTheDocument()
    expect(screen.queryByText('Exercise statistics')).not.toBeInTheDocument()
    expect(screen.queryByTestId('line-chart')).not.toBeInTheDocument()
  })

  it('requires at least five distinct workout days', () => {
    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: makeSessions([1, 2, 3, 4], 50, 10),
      isPending: false,
    } as never)

    renderChart()

    expect(screen.getByRole('heading', { level: 2, name: 'Not enough data' })).toBeInTheDocument()
    expect(screen.queryByTestId('line-chart')).not.toBeInTheDocument()
  })

  it('renders a weighted chart with all series, axes and metrics', () => {
    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: makeSessions([1, 2, 3, 4, 5], 50, 10),
      isPending: false,
    } as never)

    renderChart()

    expect(screen.getByRole('heading', { level: 2, name: 'Squat' })).toBeInTheDocument()
    expect(screen.getByText('5 workouts in history')).toBeInTheDocument()
    expect(screen.getByTestId('line-chart')).toBeInTheDocument()
    expect(screen.getByTestId('line-totalRepetitions')).toBeInTheDocument()
    expect(screen.getByTestId('line-averageWeight')).toBeInTheDocument()
    expect(screen.getByTestId('line-efficiency')).toBeInTheDocument()
    expect(screen.getByTestId('line-timeSpent')).toBeInTheDocument()
    expect(screen.getByTestId('yaxis-repetitions')).toBeInTheDocument()
    expect(screen.getByTestId('yaxis-weight')).toBeInTheDocument()
    expect(screen.getByText('Best weight')).toBeInTheDocument()
    expect(screen.getByText('Average efficiency')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Repetitions' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Weight' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Efficiency' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Time' })).toBeInTheDocument()
  })

  it('hides weight series, axis and metric for bodyweight exercises', () => {
    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: makeSessions([1, 2, 3, 4, 5], null, 10),
      isPending: false,
    } as never)

    renderChart()

    expect(screen.queryByTestId('line-averageWeight')).not.toBeInTheDocument()
    expect(screen.queryByTestId('yaxis-weight')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Weight' })).not.toBeInTheDocument()
    expect(screen.queryByText('Best weight')).not.toBeInTheDocument()
    expect(screen.getByTestId('line-totalRepetitions')).toBeInTheDocument()
    expect(screen.getByTestId('line-efficiency')).toBeInTheDocument()
  })

  it('hides repetitions series, axis and legend item for weight-only exercises', () => {
    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: makeSessions([1, 2, 3, 4, 5], 50, 0),
      isPending: false,
    } as never)

    renderChart()

    expect(screen.queryByTestId('line-totalRepetitions')).not.toBeInTheDocument()
    expect(screen.queryByTestId('yaxis-repetitions')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Repetitions' })).not.toBeInTheDocument()
    expect(screen.getByTestId('line-averageWeight')).toBeInTheDocument()
    expect(screen.getByTestId('line-efficiency')).toBeInTheDocument()
  })

  it('shows only time data when neither weight nor repetitions exist', () => {
    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: makeSessions([1, 2, 3, 4, 5], null, 0),
      isPending: false,
    } as never)

    renderChart()

    expect(screen.getByTestId('line-timeSpent')).toBeInTheDocument()
    expect(screen.queryByTestId('line-totalRepetitions')).not.toBeInTheDocument()
    expect(screen.queryByTestId('line-averageWeight')).not.toBeInTheDocument()
    expect(screen.queryByTestId('line-efficiency')).not.toBeInTheDocument()
    expect(screen.queryByText('Average efficiency')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Efficiency' })).not.toBeInTheDocument()
  })

  it('falls back to the slug when the exercise is missing from the library', () => {
    useMyExercisesQueryMock.mockReturnValue({ data: [], isPending: false } as never)
    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: makeSessions([1, 2, 3, 4, 5], 50, 10),
      isPending: false,
    } as never)

    renderChart('unknown-exercise')

    expect(screen.getByRole('heading', { level: 2, name: 'unknown-exercise' })).toBeInTheDocument()
  })

  it('switches active period buttons', () => {
    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: makeSessions([1, 2, 3, 4, 5], 50, 10),
      isPending: false,
    } as never)

    renderChart()

    const month = screen.getByRole('button', { name: 'Month' })
    const halfYear = screen.getByRole('button', { name: 'Half-year' })
    const year = screen.getByRole('button', { name: 'Year' })

    expect(month).toHaveAttribute('aria-pressed', 'true')
    expect(year).toHaveAttribute('aria-pressed', 'false')

    fireEvent.click(halfYear)

    expect(halfYear).toHaveAttribute('aria-pressed', 'true')
    expect(month).toHaveAttribute('aria-pressed', 'false')

    fireEvent.click(year)

    expect(year).toHaveAttribute('aria-pressed', 'true')
    expect(halfYear).toHaveAttribute('aria-pressed', 'false')
  })

  it('defaults to the month period when there are 30 workout days', () => {
    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: makeSessions(
        Array.from({ length: 30 }, (_, index) => index + 1),
        50,
        10,
      ),
      isPending: false,
    } as never)

    renderChart()

    expect(screen.getByRole('button', { name: 'Month' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByTestId('line-chart')).toBeInTheDocument()
  })

  it('shows the half-year requirement for 30 or fewer workout days', () => {
    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: makeSessions(
        Array.from({ length: 30 }, (_, index) => index + 1),
        50,
        10,
      ),
      isPending: false,
    } as never)

    renderChart()

    fireEvent.click(screen.getByRole('button', { name: 'Half-year' }))

    expect(
      screen.getByText('Half-year statistics requires more than 30 workout days.'),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Month' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Half-year' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByRole('button', { name: 'Year' })).toBeInTheDocument()
    expect(screen.queryByTestId('line-chart')).not.toBeInTheDocument()
  })

  it('shows the year requirement for fewer than 184 workout days', () => {
    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: makeSessions(
        Array.from({ length: 31 }, (_, index) => index + 1),
        50,
        10,
      ),
      isPending: false,
    } as never)

    renderChart()

    expect(screen.getByRole('button', { name: 'Half-year' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByTestId('line-chart')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Year' }))

    expect(
      screen.getByText(
        'Yearly statistics requires more than half a year — at least 184 workout days.',
      ),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Month' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Half-year' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Year' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.queryByTestId('line-chart')).not.toBeInTheDocument()
  })

  it('shows a no-data message when sessions are outside the selected period', () => {
    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: makeSessions([400, 401, 402, 403, 404], 50, 10),
      isPending: false,
    } as never)

    renderChart()

    expect(screen.getByText('No data for the selected period')).toBeInTheDocument()
    expect(screen.queryByTestId('line-chart')).not.toBeInTheDocument()
  })

  it('toggles a series from the legend', () => {
    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: makeSessions([1, 2, 3, 4, 5], 50, 10),
      isPending: false,
    } as never)

    renderChart()

    const weight = screen.getByRole('button', { name: 'Weight' })
    const weightLine = screen.getByTestId('line-averageWeight')

    expect(weight).toHaveAttribute('aria-pressed', 'true')
    expect(weightLine).toHaveAttribute('data-hidden', 'false')

    fireEvent.click(weight)

    expect(weight).toHaveAttribute('aria-pressed', 'false')
    expect(weightLine).toHaveAttribute('data-hidden', 'true')

    fireEvent.click(weight)

    expect(weight).toHaveAttribute('aria-pressed', 'true')
    expect(weightLine).toHaveAttribute('data-hidden', 'false')
  })

  it('shows a series description on focus and restores the hint on blur', () => {
    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: makeSessions([1, 2, 3, 4, 5], 50, 10),
      isPending: false,
    } as never)

    renderChart()

    const weight = screen.getByRole('button', { name: 'Weight' })

    expect(screen.getByText('Legend hint')).toBeInTheDocument()

    fireEvent.focus(weight)

    expect(screen.getByText('Weight description')).toBeInTheDocument()

    fireEvent.blur(weight)

    expect(screen.getByText('Legend hint')).toBeInTheDocument()
  })

  it('lists unique non-null workout names sorted alphabetically in the filter', () => {
    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: [
        makeSession(daysAgo(1), 50, 10, 60, 'Push day'),
        makeSession(daysAgo(2), 50, 10, 60, null),
        makeSession(daysAgo(3), 50, 10, 60, 'Leg day'),
        makeSession(daysAgo(4), 50, 10, 60, 'Push day'),
        makeSession(daysAgo(5), 50, 10, 60, 'Leg day'),
      ],
      isPending: false,
    } as never)

    renderChart()

    const select = screen.getByRole('combobox', { name: 'Workout name' })

    expect(select).toHaveValue('')
    expect(
      Array.from((select as HTMLSelectElement).options).map((option) => [
        option.value,
        option.textContent,
      ]),
    ).toEqual([
      ['', 'All workouts'],
      ['Leg day', 'Leg day'],
      ['Push day', 'Push day'],
    ])
  })

  it('hides the workout name filter when history has no workout names', () => {
    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: makeSessions([1, 2, 3, 4, 5], 50, 10),
      isPending: false,
    } as never)

    renderChart()

    expect(screen.queryByRole('combobox', { name: 'Workout name' })).not.toBeInTheDocument()
    expect(screen.getByTestId('line-chart')).toBeInTheDocument()
  })

  it('filters sessions by workout name and keeps the filter available when too few days match', () => {
    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: [
        ...makeSessions([1, 2, 3, 4, 5, 6], 50, 10, 'Leg day'),
        ...makeSessions([7, 8, 9, 10], 50, 10, 'Push day'),
      ],
      isPending: false,
    } as never)

    renderChart()

    const select = screen.getByRole('combobox', { name: 'Workout name' })

    expect(screen.getByText('10 workouts in history')).toBeInTheDocument()

    fireEvent.change(select, { target: { value: 'Leg day' } })

    expect(select).toHaveValue('Leg day')
    expect(screen.getByText('6 workouts in history')).toBeInTheDocument()
    expect(screen.getByTestId('line-chart')).toBeInTheDocument()

    fireEvent.change(select, { target: { value: 'Push day' } })

    expect(select).toHaveValue('Push day')
    expect(
      screen.getByText(
        'Fewer than 5 workout days match the selected filters. Change the filters or show all workouts and days.',
      ),
    ).toBeInTheDocument()
    expect(screen.queryByTestId('line-chart')).not.toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: 'Workout name' })).toBeInTheDocument()

    fireEvent.change(select, { target: { value: '' } })

    expect(select).toHaveValue('')
    expect(screen.getByText('10 workouts in history')).toBeInTheDocument()
    expect(screen.getByTestId('line-chart')).toBeInTheDocument()
  })

  it('resets the selected period when switching workout name', () => {
    const days = Array.from({ length: 40 }, (_, index) => index + 1)

    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: [
        ...makeSessions(days.slice(6), 50, 10, 'Leg day'),
        ...makeSessions(days.slice(0, 6), 50, 10, 'Push day'),
      ],
      isPending: false,
    } as never)

    renderChart()

    fireEvent.click(screen.getByRole('button', { name: 'Year' }))

    expect(screen.getByRole('button', { name: 'Year' })).toHaveAttribute('aria-pressed', 'true')

    fireEvent.change(screen.getByRole('combobox', { name: 'Workout name' }), {
      target: { value: 'Push day' },
    })

    expect(screen.getByRole('button', { name: 'Month' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByTestId('line-chart')).toBeInTheDocument()
  })

  it('filters sessions by selected weekdays', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-14T12:00:00Z'))

    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: [
        ...makeSessions([0, 7, 14, 21, 28], 50, 10, 'Leg day'),
        ...makeSessions([1, 8, 15, 22, 29], 50, 10, 'Push day'),
      ],
      isPending: false,
    } as never)

    renderChart()

    const allDays = screen.getByRole('button', { name: 'All days' })
    const monday = screen.getByRole('button', { name: 'Monday' })
    const tuesday = screen.getByRole('button', { name: 'Tuesday' })

    expect(screen.getByRole('group', { name: 'Days of week' })).toBeInTheDocument()
    expect(allDays).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('10 workouts in history')).toBeInTheDocument()

    fireEvent.click(monday)

    expect(monday).toHaveAttribute('aria-pressed', 'true')
    expect(allDays).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByText('5 workouts in history')).toBeInTheDocument()
    expect(screen.getByTestId('line-chart')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Sunday' }))

    expect(screen.getByText('10 workouts in history')).toBeInTheDocument()

    fireEvent.click(allDays)
    fireEvent.click(tuesday)

    expect(tuesday).toHaveAttribute('aria-pressed', 'true')
    expect(
      screen.getByText(
        'Fewer than 5 workout days match the selected filters. Change the filters or show all workouts and days.',
      ),
    ).toBeInTheDocument()
    expect(screen.queryByTestId('line-chart')).not.toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'Days of week' })).toBeInTheDocument()
  })

  it('combines workout name and weekday filters', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-14T12:00:00Z'))

    useMyExerciseHistoryQueryMock.mockReturnValue({
      data: [
        ...makeSessions([0, 7, 14, 21, 28], 50, 10, 'Leg day'),
        ...makeSessions([1, 8, 15, 22, 29], 50, 10, 'Push day'),
      ],
      isPending: false,
    } as never)

    renderChart()

    const select = screen.getByRole('combobox', { name: 'Workout name' })

    fireEvent.click(screen.getByRole('button', { name: 'Monday' }))
    fireEvent.change(select, { target: { value: 'Push day' } })

    expect(select).toHaveValue('Push day')
    expect(
      screen.getByText(
        'Fewer than 5 workout days match the selected filters. Change the filters or show all workouts and days.',
      ),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Monday' })).toHaveAttribute('aria-pressed', 'true')
    expect(select).toBeInTheDocument()

    fireEvent.change(select, { target: { value: 'Leg day' } })

    expect(screen.getByText('5 workouts in history')).toBeInTheDocument()
    expect(screen.getByTestId('line-chart')).toBeInTheDocument()
  })
})
