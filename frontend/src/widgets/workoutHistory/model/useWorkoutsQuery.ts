import { useInfiniteQuery } from '@tanstack/react-query'

import workoutApi from '@/entities/workout/api/workoutApi'

const getWorkouts = async ({ pageParam }: { pageParam: string | null }) => {
  const { success, data } = await workoutApi.get(pageParam)
  if (!success) {
    return undefined
  }

  return data
}

const useWorkoutsQuery = () =>
  useInfiniteQuery({
    queryKey: ['workouts'],
    queryFn: getWorkouts,
    initialPageParam: null as null | string,
    select: (data) => data.pages.flatMap((page) => page.workouts ?? []),
    getNextPageParam: (lastPage) => lastPage?.next_cursor ?? undefined,
  })

export default useWorkoutsQuery
