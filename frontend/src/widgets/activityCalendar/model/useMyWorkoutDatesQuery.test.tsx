import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import workoutApi from '@/entities/workout/api/workoutApi'

import useMyWorkoutDatesQuery from './useMyWorkoutDatesQuery'

vi.mock('@/entities/workout/api/workoutApi', () => ({
  default: { getMyDates: vi.fn() },
}))

const getMyDatesMock = vi.mocked(workoutApi.getMyDates)

const makeWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

describe('useMyWorkoutDatesQuery', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns workout dates on success', async () => {
    const dates = [{ date: '2026-01-05' }, { date: '2026-02-07' }]
    getMyDatesMock.mockResolvedValue({ success: true, data: dates } as never)

    const { result } = renderHook(() => useMyWorkoutDatesQuery(), { wrapper: makeWrapper() })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(getMyDatesMock).toHaveBeenCalledTimes(1)
    expect(result.current.data).toEqual(dates)
  })

  it('fails the query when the request is unsuccessful', async () => {
    getMyDatesMock.mockResolvedValue({ success: false } as never)
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined)

    const { result } = renderHook(() => useMyWorkoutDatesQuery(), { wrapper: makeWrapper() })

    await waitFor(() => expect(result.current.isError).toBe(true))

    expect(result.current.data).toBeUndefined()
    expect(consoleError).toHaveBeenCalled()
  })
})
