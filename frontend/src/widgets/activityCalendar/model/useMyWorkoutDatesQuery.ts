import { useQuery } from '@tanstack/react-query'

import workoutApi from '@/entities/workout/api/workoutApi'

const getMyWorkoutDates = async () => {
  const { success, data } = await workoutApi.getMyDates()
  if (!success) {
    throw new Error()
  }

  return data as { date: string }[] | []
}

const useMyWorkoutDatesQuery = () =>
  useQuery({
    queryKey: ['workouts', 'me'],
    queryFn: getMyWorkoutDates,
  })

export default useMyWorkoutDatesQuery
