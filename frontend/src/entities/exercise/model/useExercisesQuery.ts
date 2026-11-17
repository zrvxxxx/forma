import { useQuery } from '@tanstack/react-query'

import exerciseApi from '../api/exerciseApi'

const getExercises = async () => {
  const { success, data } = await exerciseApi.get()
  if (!success) {
    return null
  }

  return data
}

const useExercisesQuery = () =>
  useQuery({
    queryKey: ['exercises'],
    queryFn: getExercises,
    staleTime: 60 * 60 * 1000,
  })

export default useExercisesQuery
