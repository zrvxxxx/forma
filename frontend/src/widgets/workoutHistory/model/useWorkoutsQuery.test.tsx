import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import workoutApi from '@/entities/workout/api/workoutApi'

import useWorkoutsQuery from './useWorkoutsQuery'

vi.mock('next-intl', () => ({ useLocale: () => 'en' }))
vi.mock('@/entities/workout/api/workoutApi', () => ({ default: { getAll: vi.fn() } }))

const getAllMock = vi.mocked(workoutApi.getAll)

const makeWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

describe('useWorkoutsQuery', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('fails the query when the request is unsuccessful', async () => {
    getAllMock.mockResolvedValue({ success: false } as never)

    const { result } = renderHook(() => useWorkoutsQuery(), { wrapper: makeWrapper() })

    await waitFor(() => expect(result.current.isError).toBe(true))

    expect(result.current.data).toBeUndefined()
    expect(result.current.error).toBeInstanceOf(Error)
  })

  it('flattens pages and fetches the next page with the cursor', async () => {
    getAllMock
      .mockResolvedValueOnce({
        success: true,
        data: { workouts: [{ id: '1' }], next_cursor: 'c1' },
      } as never)
      .mockResolvedValueOnce({
        success: true,
        data: { workouts: [{ id: '2' }] },
      } as never)

    const { result } = renderHook(() => useWorkoutsQuery(), { wrapper: makeWrapper() })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(getAllMock).toHaveBeenCalledWith(null, 'en')
    expect(result.current.data).toEqual([{ id: '1' }])
    expect(result.current.hasNextPage).toBe(true)

    await act(async () => {
      await result.current.fetchNextPage()
    })

    await waitFor(() => expect(result.current.data).toEqual([{ id: '1' }, { id: '2' }]))

    expect(getAllMock).toHaveBeenLastCalledWith('c1', 'en')
    expect(result.current.hasNextPage).toBe(false)
  })
})
