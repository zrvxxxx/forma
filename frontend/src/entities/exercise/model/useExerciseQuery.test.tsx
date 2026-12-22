import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import exerciseApi from '../api/exerciseApi'

import type { ExerciseInfoItem } from './types'
import useExerciseQuery from './useExerciseQuery'

vi.mock('next/navigation', () => ({ useParams: () => ({ slug: 'squat' }) }))
vi.mock('next-intl', () => ({ useLocale: () => 'ru' }))
vi.mock('../api/exerciseApi', () => ({ default: { getExercise: vi.fn() } }))

const getExerciseMock = vi.mocked(exerciseApi.getExercise)

const makeWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

const rows: ExerciseInfoItem[] = [
  { slug: 'squat', name: 'Приседания', muscle: 'rectus-femoris', group: 'legs', role: 'agonist' },
]

describe('useExerciseQuery', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns the exercise info rows on success', async () => {
    getExerciseMock.mockResolvedValue({ success: true, data: rows } as never)

    const { result } = renderHook(() => useExerciseQuery(), { wrapper: makeWrapper() })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(getExerciseMock).toHaveBeenCalledWith('ru', 'squat')
    expect(result.current.data).toEqual(rows)
  })

  it('returns null when the request is unsuccessful', async () => {
    getExerciseMock.mockResolvedValue({ success: false } as never)

    const { result } = renderHook(() => useExerciseQuery(), { wrapper: makeWrapper() })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(result.current.data).toBeNull()
  })
})
