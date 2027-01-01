import dynamic from 'next/dynamic'
import { useTranslations } from 'next-intl'
import { Suspense } from 'react'

import { Container, Header } from '@/shared/ui'
import { ActivityCalendarSkeleton } from '@/widgets/activityCalendar'
import { ExerciseProgressSkeleton } from '@/widgets/exerciseProgress'

import styles from './StatisticsPage.module.scss'

const ActivityCalendar = dynamic(() => import('@/widgets/activityCalendar'))
const ExerciseProgress = dynamic(() => import('@/widgets/exerciseProgress'))

const StatisticsPage = () => {
  const t = useTranslations('statistics')
  const commonT = useTranslations('common')

  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container width="860px">
        <Header title={t('title')} href="/" />

        <div className={styles.content}>
          <Suspense fallback={<ActivityCalendarSkeleton label={commonT('loading')} />}>
            <ActivityCalendar />
          </Suspense>
          <Suspense fallback={<ExerciseProgressSkeleton label={commonT('loading')} />}>
            <ExerciseProgress />
          </Suspense>
        </div>
      </Container>
    </main>
  )
}

export default StatisticsPage
