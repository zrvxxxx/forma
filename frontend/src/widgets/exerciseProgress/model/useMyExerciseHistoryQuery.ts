import { skipToken, useQuery } from '@tanstack/react-query'

import exerciseApi from '@/entities/exercise/api/exerciseApi'

import type { ExerciseHistorySession } from './exerciseChartData'

const getMyExerciseHistory = async (exerciseSlug: string) => {
  const { success, data } = await exerciseApi.getHistory(exerciseSlug)
  if (!success) {
    throw new Error()
  }

  return data as ExerciseHistorySession[]
}

const useMyExerciseHistoryQuery = (exerciseSlug: string) =>
  useQuery({
    queryKey: ['exercise', 'me', exerciseSlug],
    queryFn: exerciseSlug ? () => getMyExerciseHistory(exerciseSlug) : skipToken,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 5,
  })

export default useMyExerciseHistoryQuery
