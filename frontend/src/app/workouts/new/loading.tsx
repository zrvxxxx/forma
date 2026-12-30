import { useTranslations } from 'next-intl'

import { WorkoutCreatePageSkeleton } from '@/_pages/workoutCreatePage'

export default function Loading() {
  const t = useTranslations('common')

  return <WorkoutCreatePageSkeleton label={t('loading')} />
}
