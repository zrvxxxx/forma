import { useInfiniteQuery } from '@tanstack/react-query'
import { useLocale } from 'next-intl'

import workoutApi from '@/entities/workout/api/workoutApi'
import type { Locale } from '@/shared/config/i18n/config'

const getWorkouts = async (pageParam: string | null, locale: Locale) => {
  const { success, data } = await workoutApi.getAll(pageParam, locale)
  if (!success) {
    throw new Error()
  }

  return data
}

const useWorkoutsQuery = () => {
  const locale = useLocale() as Locale

  return useInfiniteQuery({
    queryKey: ['workouts', 'me', locale],
    queryFn: ({ pageParam }: { pageParam: string | null }) => getWorkouts(pageParam, locale),
    initialPageParam: null as null | string,
    select: (data) => data.pages.flatMap((page) => page.workouts ?? []),
    getNextPageParam: (lastPage) => lastPage?.next_cursor ?? undefined,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 5,
  })
}

export default useWorkoutsQuery
