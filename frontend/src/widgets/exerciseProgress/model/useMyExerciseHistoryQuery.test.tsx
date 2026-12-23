import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import exerciseApi from '@/entities/exercise/api/exerciseApi'

import useMyExerciseHistoryQuery from './useMyExerciseHistoryQuery'

vi.mock('@/entities/exercise/api/exerciseApi', () => ({
  default: { getHistory: vi.fn() },
}))

const getHistoryMock = vi.mocked(exerciseApi.getHistory)

const makeWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

describe('useMyExerciseHistoryQuery', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns the selected exercise history', async () => {
    const history = [
      {
        date: '2026-01-01',
        restType: 'base',
        restTime: 60,
        sets: [{ weight: 40, repetitions: 10, restTime: 60 }],
      },
    ]
    getHistoryMock.mockResolvedValue({ success: true, data: history } as never)

    const { result } = renderHook(() => useMyExerciseHistoryQuery('squat'), {
      wrapper: makeWrapper(),
    })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(getHistoryMock).toHaveBeenCalledWith('squat')
    expect(result.current.data).toEqual(history)
  })

  it('returns an empty history when the exercise has no workouts', async () => {
    getHistoryMock.mockResolvedValue({ success: true, data: [] } as never)

    const { result } = renderHook(() => useMyExerciseHistoryQuery('squat'), {
      wrapper: makeWrapper(),
    })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(result.current.data).toEqual([])
  })

  it('fails the query when the request is unsuccessful', async () => {
    getHistoryMock.mockResolvedValue({ success: false } as never)
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined)

    const { result } = renderHook(() => useMyExerciseHistoryQuery('squat'), {
      wrapper: makeWrapper(),
    })

    await waitFor(() => expect(result.current.isError).toBe(true))

    expect(result.current.data).toBeUndefined()
    expect(consoleError).toHaveBeenCalled()
  })

  it('does not request history without a selected slug', async () => {
    const { result } = renderHook(() => useMyExerciseHistoryQuery(''), {
      wrapper: makeWrapper(),
    })

    await waitFor(() => expect(result.current.fetchStatus).toBe('idle'))

    expect(getHistoryMock).not.toHaveBeenCalled()
    expect(result.current.isPending).toBe(true)
  })
})
