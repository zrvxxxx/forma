import { useTranslations } from 'next-intl'

import { ExercisePageSkeleton } from '@/_pages/exercisePage'

export default function Loading() {
  const t = useTranslations('common')

  return <ExercisePageSkeleton label={t('loading')} />
}
