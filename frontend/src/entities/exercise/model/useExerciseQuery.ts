import { useQuery } from '@tanstack/react-query'
import { notFound, useParams } from 'next/navigation'
import { useLocale } from 'next-intl'
import z from 'zod'

import type { Locale } from '@/shared/config/i18n/config'

import exerciseApi from '../api/exerciseApi'

import type { ExerciseLibraryItem } from './types'

const getExercise = async (locale: Locale, slug: string) => {
  const { success, data } = await exerciseApi.getExercise(locale, slug)
  if (!success) {
    return null
  }

  return data as (ExerciseLibraryItem & { muscle: string })[]
}

const useExerciseQuery = () => {
  const { slug } = useParams()
  const locale = useLocale()

  if (!z.uuid().safeParse(slug).success) {
    // notFound()
  }

  return useQuery({
    queryKey: ['exercise', slug, locale],
    queryFn: () => getExercise(locale as Locale, slug as string),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 5,
  })
}

export default useExerciseQuery
