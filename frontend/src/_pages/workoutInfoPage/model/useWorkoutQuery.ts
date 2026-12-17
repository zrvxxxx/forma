import { useQuery } from '@tanstack/react-query'
import { notFound, useParams } from 'next/navigation'
import z from 'zod'

import workoutApi from '@/entities/workout/api/workoutApi'
import type { WorkoutDetails } from '@/entities/workout/model/types'

const getWorkout = async (id: string) => {
  const { success, data } = await workoutApi.get(id)
  if (!success) {
    return undefined
  }

  return data as WorkoutDetails
}

const useWorkoutQuery = () => {
  const { id } = useParams()

  if (!z.uuid().safeParse(id).success) {
    notFound()
  }

  return useQuery({
    queryKey: ['workout', id],
    queryFn: () => getWorkout(id as string),
  })
}

export default useWorkoutQuery
