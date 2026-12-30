import { useTranslations } from 'next-intl'

import { WorkoutInfoPageSkeleton } from '@/_pages/workoutInfoPage'

export default function Loading() {
  const t = useTranslations('common')

  return <WorkoutInfoPageSkeleton label={t('loading')} />
}
