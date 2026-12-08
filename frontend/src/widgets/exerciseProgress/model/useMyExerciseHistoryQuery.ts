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

const useMyExerciseHistoryQuery = (exerciseSlug: string) => useQuery({
  queryKey: ['exercise', 'my', exerciseSlug],
  queryFn: exerciseSlug ? () => getMyExerciseHistory(exerciseSlug) : skipToken
})

export default useMyExerciseHistoryQuery
