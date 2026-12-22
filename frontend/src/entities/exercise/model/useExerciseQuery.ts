import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { useLocale } from 'next-intl'

import type { Locale } from '@/shared/config/i18n/config'

import exerciseApi from '../api/exerciseApi'

import type { ExerciseInfoItem } from './types'

const getExercise = async (locale: Locale, slug: string) => {
  const { success, data } = await exerciseApi.getExercise(locale, slug)
  if (!success) {
    return null
  }

  return data as ExerciseInfoItem[]
}

const useExerciseQuery = () => {
  const { slug } = useParams()
  const locale = useLocale()

  return useQuery({
    queryKey: ['exercise', slug, locale],
    queryFn: () => getExercise(locale as Locale, slug as string),
    enabled: Boolean(slug),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 5,
  })
}

export default useExerciseQuery
