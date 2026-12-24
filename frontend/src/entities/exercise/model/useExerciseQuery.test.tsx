import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import exerciseApi from '../api/exerciseApi'

import type { ExerciseInfo } from './types'
import useExerciseQuery from './useExerciseQuery'

vi.mock('next/navigation', () => ({ useParams: () => ({ slug: 'squat' }) }))
vi.mock('next-intl', () => ({ useLocale: () => 'ru' }))
vi.mock('../api/exerciseApi', () => ({ default: { getExercise: vi.fn() } }))

const getExerciseMock = vi.mocked(exerciseApi.getExercise)

const makeWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, retryDelay: 0 } },
  })

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

const exercise: ExerciseInfo = {
  slug: 'squat',
  name: 'Приседания',
  media: 'exercises/squat/video.mp4',
  videoUrl: 'https://media.example.com/exercises/squat/video.mp4',
  muscles: [
    { muscle: 'rectus-femoris', name: 'Прямая мышца бедра', group: 'legs', role: 'agonist' },
  ],
}

describe('useExerciseQuery', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns the exercise info on success', async () => {
    getExerciseMock.mockResolvedValue({ success: true, data: exercise } as never)

    const { result } = renderHook(() => useExerciseQuery(), { wrapper: makeWrapper() })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(getExerciseMock).toHaveBeenCalledWith('ru', 'squat')
    expect(result.current.data).toEqual(exercise)
  })

  it('fails the query when the request is unsuccessful', async () => {
    getExerciseMock.mockResolvedValue({ success: false } as never)

    const { result } = renderHook(() => useExerciseQuery(), { wrapper: makeWrapper() })

    await waitFor(() => expect(result.current.isError).toBe(true))

    expect(result.current.data).toBeUndefined()
    expect(result.current.error).toBeInstanceOf(Error)
    expect(getExerciseMock).toHaveBeenCalledTimes(4)
  })
})
