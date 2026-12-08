import { useQuery } from '@tanstack/react-query'
import { useLocale } from 'next-intl'

import exerciseApi from '@/entities/exercise/api/exerciseApi'
import type { Locale } from '@/shared/config/i18n/config'

const getMyExercises = async (lang: Locale) => {
  const { success, data } = await exerciseApi.getMy(lang)
  if (!success) {
    return undefined
  }

  return data as { slug: string; name: string }[]
}

const useMyExercisesQuery = () => {
  const locale = useLocale() as Locale

  return useQuery({
    queryKey: ['exercises', 'me', locale],
    queryFn: () => getMyExercises(locale),
    staleTime: 1000 * 60 * 30, 
    gcTime: 1000 * 60 * 60,
  })
}

export default useMyExercisesQuery
