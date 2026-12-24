import { useQuery } from '@tanstack/react-query'
import { useLocale } from 'next-intl'

import type { Locale } from '@/shared/config/i18n/config'

import exerciseApi from '../api/exerciseApi'

import type { ExerciseLibraryItem } from './types'

const getExercisesWithGroups = async (locale: Locale) => {
  const { success, data } = await exerciseApi.get(locale, ['groups'])
  if (!success) {
    throw new Error()
  }

  return data as ExerciseLibraryItem[]
}

const useExercisesWithGroupsQuery = () => {
  const locale = useLocale() as Locale

  return useQuery({
    queryKey: ['exercises', locale, 'groups'],
    queryFn: () => getExercisesWithGroups(locale),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 5,
  })
}

export default useExercisesWithGroupsQuery
