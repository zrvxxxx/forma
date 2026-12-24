import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import deleteWorkout from '../api/deleteWorkout'

import useDeleteWorkout from './useDeleteWorkout'

const { t, push, deleteWorkoutMock } = vi.hoisted(() => {
  const t = Object.assign(
    vi.fn((key: string) => `tr:${key}`),
    {
      has: vi.fn((code: string) => code === 'NOT_FOUND'),
    },
  )

  return {
    t,
    push: vi.fn(),
    deleteWorkoutMock: vi.fn(),
  }
})

vi.mock('next/navigation', () => ({ useRouter: () => ({ push }) }))
vi.mock('next-intl', () => ({ useLocale: () => 'en', useTranslations: () => t }))
vi.mock('../api/deleteWorkout', () => ({ default: deleteWorkoutMock }))

const deleteWorkoutApiMock = vi.mocked(deleteWorkout)

const makeWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false }, queries: { retry: false } },
  })

  return {
    queryClient,
    wrapper: ({ children }: { children: React.ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    ),
  }
}

describe('useDeleteWorkout', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    deleteWorkoutApiMock.mockReset()
  })

  it('deletes the workout, redirects and refreshes workout history', async () => {
    deleteWorkoutApiMock.mockResolvedValue({ success: true } as never)
    const { queryClient, wrapper } = makeWrapper()
    const invalidateSpy = vi.spyOn(queryClient, 'invalidateQueries')

    const { result } = renderHook(() => useDeleteWorkout('workout-1'), { wrapper })

    await act(async () => {
      await result.current.onClick()
    })

    expect(deleteWorkoutApiMock).toHaveBeenCalledWith('workout-1')
    expect(push).toHaveBeenCalledWith('/workouts')
    expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ['workouts', 'me', 'en'] })
  })

  it('does not redirect when the API rejects the deletion', async () => {
    deleteWorkoutApiMock.mockResolvedValue({
      success: false,
      message: 'Workout not found',
      code: 'NOT_FOUND',
      status: 404,
    } as never)
    const { queryClient, wrapper } = makeWrapper()
    const invalidateSpy = vi.spyOn(queryClient, 'invalidateQueries')

    const { result } = renderHook(() => useDeleteWorkout('workout-1'), { wrapper })

    await act(async () => {
      await expect(result.current.onClick()).rejects.toThrow('Workout not found')
    })

    expect(t.has).toHaveBeenCalledWith('NOT_FOUND')
    expect(t).toHaveBeenCalledWith('NOT_FOUND')
    expect(push).not.toHaveBeenCalled()
    expect(invalidateSpy).not.toHaveBeenCalled()
  })

  it.each([
    ['unknown code', { success: false, message: 'Server error', code: 'UNKNOWN', status: 500 }],
    ['missing code', { success: false, message: 'Server error', status: 500 }],
  ])('returns a generic error for an unsuccessful deletion with %s', async (_, response) => {
    deleteWorkoutApiMock.mockResolvedValue(response as never)
    const { wrapper } = makeWrapper()

    const { result } = renderHook(() => useDeleteWorkout('workout-1'), { wrapper })

    await act(async () => {
      await expect(result.current.onClick()).rejects.toThrow('Server error')
    })

    expect(t).toHaveBeenCalledWith('SERVER_ERROR')
    expect(push).not.toHaveBeenCalled()
  })
})
