import { render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { WorkoutDetails } from '@/entities/workout/model/types'

import useWorkoutQuery from '../model/useWorkoutQuery'

import WorkoutInfoPage from './WorkoutInfoPage'

const translations: Record<string, Record<string, string>> = {
  common: {
    back: 'Back',
    loading: 'Loading',
  },
  pages: {
    workout: 'Workout',
  },
  'entities.workout': {
    date: 'Date',
    totalTime: 'Total time',
    exercises: 'Exercises',
    sets: 'Sets',
    setTag: 'Set {index}',
    repetitions: 'repetitions',
    kg: 'kg',
    min: 'min',
    sec: 'sec',
    nextSession: 'Next Session',
    review: 'Review',
  },
}

vi.mock('next/link', () => ({
  default: ({ children, ...props }: { children: React.ReactNode; href?: string }) => (
    <a {...props}>{children}</a>
  ),
}))

vi.mock('next-intl', () => ({
  useLocale: () => 'en',
  useTranslations: (scope: string) => (key: string, values?: Record<string, string | number>) => {
    const template = translations[scope]?.[key] ?? key

    return template.replace(/\{(\w+)\}/g, (_, name: string) => String(values?.[name] ?? ''))
  },
}))

vi.mock('../model/useWorkoutQuery', () => ({
  default: vi.fn(),
}))

vi.mock('@/features/deleteWorkout', () => ({
  default: ({ id }: { id: string }) => <button type="button">Delete {id}</button>,
}))

vi.mock('./parts/MuscleGroupChart', () => ({
  default: ({ exercises }: { exercises: unknown[] }) => (
    <div data-testid="muscle-chart">{exercises.length}</div>
  ),
}))

const useWorkoutQueryMock = vi.mocked(useWorkoutQuery)

const workout: WorkoutDetails = {
  name: 'Leg day',
  date: '2026-09-12',
  review: 'Felt strong',
  nextNote: 'Add weight',
  exercises: [
    {
      id: 'ex-1',
      name: 'Squat',
      restType: 'base',
      restTime: 180,
      groups: [{ group: 'legs', role: 'agonist' }],
      sets: [
        { id: 'set-1', weight: 60, repetitions: 10, restTime: null },
        { id: 'set-2', weight: 80, repetitions: 5, restTime: 190 },
      ],
    },
    {
      id: 'ex-2',
      name: 'Push-up',
      restType: 'custom',
      groups: [{ group: 'chest', role: 'agonist' }],
      sets: [
        { id: 'set-3', weight: null, repetitions: 12, restTime: 90 },
        { id: 'set-4', weight: 0, repetitions: 15, restTime: null },
      ],
    },
  ],
}

const mockQuery = (data: WorkoutDetails | undefined, isPending = false) => {
  useWorkoutQueryMock.mockReturnValue({
    data,
    isPending,
  } as unknown as ReturnType<typeof useWorkoutQuery>)
}

describe('WorkoutInfoPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders a skeleton while the workout is pending', () => {
    mockQuery(undefined, true)

    render(<WorkoutInfoPage id="workout-1" />)

    const status = screen.getByRole('status', { name: 'Loading' })
    expect(status.querySelector('.skeleton')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 1 })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Delete/ })).not.toBeInTheDocument()
  })

  it('renders nothing while the workout is unavailable', () => {
    mockQuery(undefined)

    const { container } = render(<WorkoutInfoPage id="workout-1" />)

    expect(container).toBeEmptyDOMElement()
  })

  it('renders workout totals, exercises, sets, notes and delete action', async () => {
    mockQuery(workout)

    render(<WorkoutInfoPage id="workout-1" />)

    expect(screen.getByRole('heading', { level: 1, name: 'Leg day' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back' })).toHaveAttribute('href', '/workouts')
    expect(screen.getByText('September 12, 2026')).toBeInTheDocument()

    const overview = screen.getByRole('region', { name: 'Date' })
    expect(within(overview).getByText('Total time').nextElementSibling).toHaveTextContent(
      '07 min 30 sec',
    )
    expect(within(overview).getByText('Exercises').nextElementSibling).toHaveTextContent('2')
    expect(within(overview).getByText('Sets').nextElementSibling).toHaveTextContent('4')

    expect(await screen.findByTestId('muscle-chart')).toHaveTextContent('2')
    expect(screen.getByRole('heading', { level: 3, name: 'Squat' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Push-up' })).toBeInTheDocument()
    expect(screen.getByText('03 min 00 sec')).toBeInTheDocument()
    expect(screen.getByText('03 min 10 sec')).toBeInTheDocument()
    expect(screen.getByText('01 min 30 sec')).toBeInTheDocument()
    expect(screen.getAllByText('repetitions')).toHaveLength(4)
    expect(screen.getAllByText('kg')).toHaveLength(2)
    expect(screen.getByText('60')).toBeInTheDocument()
    expect(screen.getByText('80')).toBeInTheDocument()
    expect(screen.getAllByText(/^Set \d+$/)).toHaveLength(4)

    expect(screen.getByRole('heading', { level: 2, name: 'Next Session' })).toBeInTheDocument()
    expect(screen.getByText('Add weight')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Review' })).toBeInTheDocument()
    expect(screen.getByText('Felt strong')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Delete workout-1' })).toBeInTheDocument()
  })

  it('renders a fallback title and omits empty notes and optional details', async () => {
    mockQuery({
      name: null,
      date: 'unknown-date',
      review: null,
      nextNote: null,
      exercises: [
        {
          id: 'ex-1',
          name: 'Plank',
          restType: 'custom',
          groups: [],
          sets: [{ id: 'set-1', weight: null, repetitions: 1, restTime: null }],
        },
      ],
    })

    render(<WorkoutInfoPage id="workout-2" />)

    await screen.findByTestId('muscle-chart')

    expect(screen.getByRole('heading', { level: 1, name: 'Workout' })).toBeInTheDocument()
    expect(screen.getByText('unknown-date')).toBeInTheDocument()
    expect(screen.getByText('Total time').nextElementSibling).toHaveTextContent('00 sec')
    expect(screen.getByRole('heading', { level: 3, name: 'Plank' })).toBeInTheDocument()
    expect(screen.queryByText('kg')).not.toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { level: 2, name: 'Next Session' }),
    ).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 2, name: 'Review' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Delete workout-2' })).toBeInTheDocument()
  })
})
