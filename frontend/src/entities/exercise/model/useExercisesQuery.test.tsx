import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import exerciseApi from '../api/exerciseApi'

import useExercisesQuery from './useExercisesQuery'

vi.mock('next-intl', () => ({ useLocale: () => 'ru' }))
vi.mock('../api/exerciseApi', () => ({ default: { get: vi.fn() } }))

const getMock = vi.mocked(exerciseApi.get)

const makeWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

describe('useExercisesQuery', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns exercises on success', async () => {
    getMock.mockResolvedValue({
      success: true,
      data: [{ slug: 'squat', name: 'Squat' }],
    } as never)

    const { result } = renderHook(() => useExercisesQuery(), { wrapper: makeWrapper() })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(getMock).toHaveBeenCalledWith('ru')
    expect(result.current.data).toEqual([{ slug: 'squat', name: 'Squat' }])
  })

  it('fails the query when the request is unsuccessful', async () => {
    getMock.mockResolvedValue({ success: false } as never)

    const { result } = renderHook(() => useExercisesQuery(), { wrapper: makeWrapper() })

    await waitFor(() => expect(result.current.isError).toBe(true))

    expect(result.current.data).toBeUndefined()
    expect(result.current.error).toBeInstanceOf(Error)
  })
})
