import { useTranslations } from 'next-intl'

import { ExercisesPageSkeleton } from '@/_pages/exercisesPage'

export default function Loading() {
  const t = useTranslations('common')

  return <ExercisesPageSkeleton label={t('loading')} />
}
