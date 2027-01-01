import { useTranslations } from 'next-intl'

import { StatisticsPageSkeleton } from '@/_pages/statisticsPage'

export default function Loading() {
  const t = useTranslations('common')

  return <StatisticsPageSkeleton label={t('loading')} />
}
