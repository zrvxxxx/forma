import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { Workout } from '@/entities/workout/model/types'

import createWorkout from '../api/createWorkout'

import useCreateWorkout from './useCreateWorkout'
import type { Controls, SlugTypes } from './useWorkoutControls'

const { push, t } = vi.hoisted(() => ({
  push: vi.fn(),
  t: Object.assign(
    vi.fn((key: string) => `tr:${key}`),
    { has: vi.fn(() => true) },
  ),
}))

vi.mock('next/navigation', () => ({ useRouter: () => ({ push }) }))
vi.mock('next-intl', () => ({ useLocale: () => 'en', useTranslations: () => t }))
vi.mock('../api/createWorkout', () => ({ default: vi.fn() }))

const createWorkoutMock = vi.mocked(createWorkout)

const makeWorkout = (overrides: Partial<Workout> = {}): Workout => ({
  id: 'workout-1',
  name: 'Leg day',
  date: '2024-01-15',
  review: 'Solid',
  nextNote: 'More volume',
  exercises: [
    {
      id: 'ex-1',
      name: 'Squat',
      slug: 'squat',
      timeMode: 'base',
      restTime: '01:30',
      isConfirmed: true,
      sets: [
        { id: 's1', repetitions: 10, weight: 60, isConfirmed: true },
        { id: 's2', repetitions: 8, weight: 70, isConfirmed: true, restTime: '02:00' },
      ],
    },
  ],
  ...overrides,
})

const makeGetControls =
  (active: Partial<Record<SlugTypes, boolean>> = {}) =>
  (slug: SlugTypes): Controls => ({
    slug,
    isActive: active[slug] ?? false,
    onClick: vi.fn(),
  })

const makeWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  })

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

const renderCreateWorkout = (workout: Workout, active: Partial<Record<SlugTypes, boolean>>) =>
  renderHook(() => useCreateWorkout(workout, makeGetControls(active)), {
    wrapper: makeWrapper(),
  })

describe('useCreateWorkout', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    t.has.mockReturnValue(true)
  })

  it('submits the active fields, redirects on success and resets the submitting flag', async () => {
    createWorkoutMock.mockResolvedValue({ success: true } as never)
    const { result } = renderCreateWorkout(makeWorkout(), {
      workoutName: true,
      workoutDate: true,
      nextWorkout: true,
      review: true,
    })

    await act(async () => {
      await result.current.onClick()
    })

    expect(createWorkoutMock).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Leg day',
        date: '2024-01-15',
        review: 'Solid',
        nextNote: 'More volume',
      }),
      expect.any(String),
    )
    expect(push).toHaveBeenCalledWith('/')
    expect(result.current.error).toBe(false)
    expect(result.current.isSubmitting).toBe(false)
  })

  it('clears inactive fields and uses today when the date control is off', async () => {
    createWorkoutMock.mockResolvedValue({ success: true } as never)
    const { result } = renderCreateWorkout(makeWorkout(), {})

    await act(async () => {
      await result.current.onClick()
    })

    const body = createWorkoutMock.mock.calls[0][0] as {
      name: unknown
      review: unknown
      nextNote: unknown
      date: string
    }

    expect(body.name).toBeNull()
    expect(body.review).toBeNull()
    expect(body.nextNote).toBeNull()
    expect(body.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(body.date).not.toBe('2024-01-15')
  })

  it('omits rest time from exercises and sets when absent', async () => {
    createWorkoutMock.mockResolvedValue({ success: true } as never)
    const workout = makeWorkout({
      exercises: [
        {
          id: 'ex-1',
          name: 'Squat',
          slug: 'squat',
          timeMode: 'base',
          isConfirmed: true,
          sets: [{ id: 's1', repetitions: 10, weight: 60, isConfirmed: true }],
        },
      ],
    })
    const { result } = renderCreateWorkout(workout, {})

    await act(async () => {
      await result.current.onClick()
    })

    const body = createWorkoutMock.mock.calls[0][0] as { exercises: unknown }

    expect(body.exercises).toEqual([
      {
        slug: 'squat',
        timeMode: 'base',
        sets: [{ weight: 60, repetitions: 10 }],
      },
    ])
  })

  it('keeps rest time on exercises and sets when present', async () => {
    createWorkoutMock.mockResolvedValue({ success: true } as never)
    const { result } = renderCreateWorkout(makeWorkout(), {})

    await act(async () => {
      await result.current.onClick()
    })

    const body = createWorkoutMock.mock.calls[0][0] as {
      exercises: { restTime?: string; sets: { restTime?: string }[] }[]
    }

    expect(body.exercises[0].restTime).toBe('01:30')
    expect(body.exercises[0].sets[1].restTime).toBe('02:00')
  })

  it('shows the translated error for a known code', async () => {
    createWorkoutMock.mockResolvedValue({
      success: false,
      message: 'taken',
      code: 'USER_ALREADY_EXISTS',
      status: 409,
    } as never)
    const { result } = renderCreateWorkout(makeWorkout(), {})

    await act(async () => {
      await result.current.onClick().catch(() => undefined)
    })

    expect(result.current.error).toBe('tr:USER_ALREADY_EXISTS')
    expect(push).not.toHaveBeenCalled()
    expect(result.current.isSubmitting).toBe(false)
  })

  it('falls back to a generic error for an unknown code', async () => {
    t.has.mockReturnValue(false)
    createWorkoutMock.mockResolvedValue({
      success: false,
      message: 'oops',
      code: 'UNKNOWN',
      status: 500,
    } as never)
    const { result } = renderCreateWorkout(makeWorkout(), {})

    await act(async () => {
      await result.current.onClick().catch(() => undefined)
    })

    expect(result.current.error).toBe('tr:SERVER_ERROR')
  })
})
