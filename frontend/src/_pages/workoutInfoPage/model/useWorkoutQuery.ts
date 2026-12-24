import { useQuery } from '@tanstack/react-query'
import { notFound, useParams } from 'next/navigation'
import { useLocale } from 'next-intl'
import z from 'zod'

import workoutApi from '@/entities/workout/api/workoutApi'
import type { WorkoutDetails } from '@/entities/workout/model/types'
import type { Locale } from '@/shared/config/i18n/config'

const getWorkout = async (id: string, locale: Locale) => {
  const { success, data } = await workoutApi.get(id, locale)
  if (!success) {
    throw new Error()
  }

  return data as WorkoutDetails
}

const useWorkoutQuery = () => {
  const { id } = useParams()
  const locale = useLocale()

  if (!z.uuid().safeParse(id).success) {
    notFound()
  }

  return useQuery({
    queryKey: ['workout', id, locale],
    queryFn: () => getWorkout(id as string, locale as Locale),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 5,
  })
}

export default useWorkoutQuery
