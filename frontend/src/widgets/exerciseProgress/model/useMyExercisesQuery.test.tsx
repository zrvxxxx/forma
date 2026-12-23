import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import exerciseApi from '@/entities/exercise/api/exerciseApi'

import useMyExercisesQuery from './useMyExercisesQuery'

vi.mock('next-intl', () => ({ useLocale: () => 'en' }))
vi.mock('@/entities/exercise/api/exerciseApi', () => ({
  default: { getMy: vi.fn() },
}))

const getMyMock = vi.mocked(exerciseApi.getMy)

const makeWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

describe('useMyExercisesQuery', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns the current user exercises for the active locale', async () => {
    const exercises = [{ slug: 'squat', name: 'Squat' }]
    getMyMock.mockResolvedValue({ success: true, data: exercises } as never)

    const { result } = renderHook(() => useMyExercisesQuery(), {
      wrapper: makeWrapper(),
    })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(getMyMock).toHaveBeenCalledWith('en')
    expect(result.current.data).toEqual(exercises)
  })

  it('fails the query when the request is unsuccessful', async () => {
    getMyMock.mockResolvedValue({ success: false } as never)
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined)

    const { result } = renderHook(() => useMyExercisesQuery(), {
      wrapper: makeWrapper(),
    })

    await waitFor(() => expect(result.current.isError).toBe(true))

    expect(result.current.data).toBeUndefined()
    expect(consoleError).toHaveBeenCalled()
  })

  it('returns an empty exercise library', async () => {
    getMyMock.mockResolvedValue({ success: true, data: [] } as never)

    const { result } = renderHook(() => useMyExercisesQuery(), {
      wrapper: makeWrapper(),
    })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(result.current.data).toEqual([])
  })
})
