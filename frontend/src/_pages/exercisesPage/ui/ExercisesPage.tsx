import dynamic from 'next/dynamic'
import { useTranslations } from 'next-intl'
import { Suspense } from 'react'

import { Container, Header } from '@/shared/ui'
import { ExercisesListSkeleton } from '@/widgets/exercisesList'

const ExercisesList = dynamic(() => import('@/widgets/exercisesList'))

const ExercisesPage = () => {
  const t = useTranslations('common')

  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container>
        <Header title={t('exercises')} href="/" />

        <Suspense fallback={<ExercisesListSkeleton label={t('loading')} />}>
          <ExercisesList />
        </Suspense>
      </Container>
    </main>
  )
}

export default ExercisesPage
