import { useQuery } from '@tanstack/react-query'
import { useLocale } from 'next-intl'

import type { Locale } from '@/shared/config/i18n/config'

import exerciseApi from '../api/exerciseApi'

import type { ExerciseLibrary, ExerciseLibraryItem } from './types'

const getExercises = async (locale: Locale) => {
  const { success, data } = await exerciseApi.get(locale)
  if (!success) {
    return null
  }

  return data as ExerciseLibrary[] | ExerciseLibraryItem[]
}

const useExercisesQuery = () => {
  const locale = useLocale() as Locale

  return useQuery({
    queryKey: ['exercises', locale],
    queryFn: () => getExercises(locale),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 5,
  })
}

export default useExercisesQuery
