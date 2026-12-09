import { skipToken, useQuery } from '@tanstack/react-query'

import exerciseApi from '@/entities/exercise/api/exerciseApi'

import type { ExerciseHistorySession } from './exerciseChartData'

const getMyExerciseHistory = async (exerciseSlug: string) => {
  const { success, data } = await exerciseApi.getHistory(exerciseSlug)
  if (!success) {
    return undefined
  }

  return data as ExerciseHistorySession[]
}

const useMyExerciseHistoryQuery = (exerciseSlug: string) =>
  useQuery({
    queryKey: ['exercise', 'me', exerciseSlug],
    queryFn: exerciseSlug ? () => getMyExerciseHistory(exerciseSlug) : skipToken,
    staleTime: 1000 * 60 * 30,
    gcTime: 1000 * 60 * 60,
  })

export default useMyExerciseHistoryQuery
