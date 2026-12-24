import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import exerciseApi from '../api/exerciseApi'

import type { ExerciseLibraryItem } from './types'
import useExercisesWithGroupsQuery from './useExercisesWithGroupsQuery'

vi.mock('next-intl', () => ({ useLocale: () => 'en' }))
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

describe('useExercisesWithGroupsQuery', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('requests the exercise library with muscle groups for the active locale', async () => {
    const exercises: ExerciseLibraryItem[] = [
      { slug: 'squat', name: 'Squat', group: 'legs', role: 'agonist' },
    ]
    getMock.mockResolvedValue({ success: true, data: exercises } as never)

    const { result } = renderHook(() => useExercisesWithGroupsQuery(), {
      wrapper: makeWrapper(),
    })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(getMock).toHaveBeenCalledWith('en', ['groups'])
    expect(result.current.data).toEqual(exercises)
  })

  it('fails the query when the request is unsuccessful', async () => {
    getMock.mockResolvedValue({ success: false } as never)

    const { result } = renderHook(() => useExercisesWithGroupsQuery(), {
      wrapper: makeWrapper(),
    })

    await waitFor(() => expect(result.current.isError).toBe(true))

    expect(result.current.data).toBeUndefined()
    expect(result.current.error).toBeInstanceOf(Error)
  })
})
