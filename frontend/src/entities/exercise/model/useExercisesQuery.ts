import { useQuery } from '@tanstack/react-query'
import { useLocale } from 'next-intl'

import type { Locale } from '@/shared/config/i18n/config'

import exerciseApi from '../api/exerciseApi'

import type { ExerciseLibraryItem } from './types'

const getExercises = async (locale: Locale) => {
  const { success, data } = await exerciseApi.get(locale)
  if (!success) {
    return null
  }

  return data as ExerciseLibraryItem[]
}

const useExercisesQuery = () => {
  const locale = useLocale() as Locale

  return useQuery({
    queryKey: ['exercises'],
    queryFn: () => getExercises(locale),
    staleTime: 60 * 60 * 1000,
  })
}

export default useExercisesQuery
