import { skipToken, useQuery } from "@tanstack/react-query";

import exerciseApi from "@/entities/exercise/api/exerciseApi";

interface Data {
  date: string;
  restType: string;
  restTime: number | null;
  sets: {
    weight: number | null;
    repetitions: number | null;
    restTime: number | null;
  }[];
}

const getMyExerciseHistory = async (exerciseSlug: string) => {
  const { success, data } = await exerciseApi.getHistory(exerciseSlug)
  if (!success) {
    return undefined
  }

  return data as Data
}

const useMyExerciseHistoryQuery = (exerciseSlug: string) => useQuery({
  queryKey: ['exercise', 'my', exerciseSlug],
  queryFn: exerciseSlug ? () => getMyExerciseHistory(exerciseSlug) : skipToken
})

export default useMyExerciseHistoryQuery
