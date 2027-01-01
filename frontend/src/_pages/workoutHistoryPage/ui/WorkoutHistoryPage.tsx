import dynamic from 'next/dynamic'
import { useTranslations } from 'next-intl'
import { Suspense } from 'react'

import { Container, Header } from '@/shared/ui'
import { WorkoutHistorySkeleton } from '@/widgets/workoutHistory'

const WorkoutHistory = dynamic(() => import('@/widgets/workoutHistory'))

const WorkoutHistoryPage = () => {
  const t = useTranslations('pages')
  const commonT = useTranslations('common')

  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container>
        <Header title={t('history')} href="/" />

        <Suspense fallback={<WorkoutHistorySkeleton label={commonT('loading')} />}>
          <WorkoutHistory />
        </Suspense>
      </Container>
    </main>
  )
}

export default WorkoutHistoryPage
