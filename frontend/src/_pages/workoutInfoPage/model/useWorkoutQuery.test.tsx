import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import workoutApi from '@/entities/workout/api/workoutApi'
import type { WorkoutDetails } from '@/entities/workout/model/types'

import useWorkoutQuery from './useWorkoutQuery'

const { params, notFound } = vi.hoisted(() => ({
  params: { id: '11111111-1111-4111-8111-111111111111' },
  notFound: vi.fn(),
}))

vi.mock('next/navigation', () => ({
  useParams: () => params,
  notFound,
}))
vi.mock('next-intl', () => ({ useLocale: () => 'en' }))
vi.mock('@/entities/workout/api/workoutApi', () => ({
  default: { get: vi.fn() },
}))

const getWorkoutMock = vi.mocked(workoutApi.get)
const validId = '11111111-1111-4111-8111-111111111111'

const workout: WorkoutDetails = {
  name: 'Leg day',
  date: '2026-09-12',
  review: null,
  nextNote: null,
  exercises: [],
}

const makeWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

describe('useWorkoutQuery', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    params.id = validId
  })

  it('returns the workout for a valid id and active locale', async () => {
    getWorkoutMock.mockResolvedValue({ success: true, data: workout } as never)

    const { result } = renderHook(() => useWorkoutQuery(), { wrapper: makeWrapper() })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(notFound).not.toHaveBeenCalled()
    expect(getWorkoutMock).toHaveBeenCalledWith(validId, 'en')
    expect(result.current.data).toEqual(workout)
  })

  it('fails the query when the request is unsuccessful', async () => {
    getWorkoutMock.mockResolvedValue({ success: false } as never)
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined)

    const { result } = renderHook(() => useWorkoutQuery(), { wrapper: makeWrapper() })

    await waitFor(() => expect(result.current.isError).toBe(true))

    expect(result.current.data).toBeUndefined()
    expect(consoleError).toHaveBeenCalled()
  })

  it('calls notFound for an invalid workout id', () => {
    params.id = 'not-a-uuid'
    getWorkoutMock.mockResolvedValue({ success: true, data: workout } as never)

    renderHook(() => useWorkoutQuery(), { wrapper: makeWrapper() })

    expect(notFound).toHaveBeenCalledTimes(1)
  })
})
