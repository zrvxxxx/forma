import { useTranslations } from 'next-intl'

import { WorkoutHistoryPageSkeleton } from '@/_pages/workoutHistoryPage'

export default function Loading() {
  const t = useTranslations('common')

  return <WorkoutHistoryPageSkeleton label={t('loading')} />
}
