import { useInfiniteQuery } from '@tanstack/react-query'

import workoutApi from '@/entities/workout/api/workoutApi'

const getWorkouts = async ({ pageParam = 0 }) => {
  const { success, data } = await workoutApi.get(20, pageParam)
  if (!success) {
    return undefined
  }

  return data.workouts
}

const useWorkoutsQuery = () =>
  useInfiniteQuery({
    queryKey: ['workouts'],
    queryFn: getWorkouts,
    initialPageParam: 0,

    getNextPageParam: (lastPage, pages) => {
      if (lastPage.length < 20) {
        return undefined
      }
      return pages.length * 20
    },
  })

export default useWorkoutsQuery
