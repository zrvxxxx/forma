import { useTranslations } from 'next-intl'

import { Container, Header } from '@/shared/ui'

import ExercisesList from './ExercisesList/ExercisesList'

const ExercisesPage = () => {
  const t = useTranslations('common')

  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container>
        <Header title={t('exercises')} href="/" />

        <ExercisesList />
      </Container>
    </main>
  )
}

export default ExercisesPage
