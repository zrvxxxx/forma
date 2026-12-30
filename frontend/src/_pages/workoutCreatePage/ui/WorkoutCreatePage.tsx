import dynamic from 'next/dynamic'
import { useTranslations } from 'next-intl'
import { Suspense } from 'react'

import { WorkoutCreateSkeleton } from '@/features/createWorkout'
import { Container, Header } from '@/shared/ui'

const WorkoutCreate = dynamic(() => import('@/features/createWorkout'))

const WorkoutCreatePage = () => {
  const t = useTranslations('pages')
  const commonT = useTranslations('common')

  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container width="640px">
        <Header title={t('newWorkout')} href="/" />

        <Suspense fallback={<WorkoutCreateSkeleton label={commonT('loading')} />}>
          <WorkoutCreate />
        </Suspense>
      </Container>
    </main>
  )
}

export default WorkoutCreatePage
