import exerciseApi from "@/entities/exercise/api/exerciseApi";
import { useQuery } from "@tanstack/react-query";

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

const getMyExerciseHistory = async () => {
  const { success, data } = await exerciseApi.getHistory()
  if (!success) {
    return undefined
  }

  return data as Data
}

const useMyExerciseHistoryQuery = (exerciseSlug: string) => useQuery({
  queryKey: ['exercise', 'my', exerciseSlug],
  queryFn: getMyExerciseHistory
})
