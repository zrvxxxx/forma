import { useTranslations } from 'next-intl'

import WorkoutCreate from '@/features/createWorkout'
import { Container, Header } from '@/shared/ui'

const WorkoutCreatePage = () => {
  const t = useTranslations('pages')

  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container width="640px">
        <Header title={t('newWorkout')} href="/" />

        <WorkoutCreate />
      </Container>
    </main>
  )
}

export default WorkoutCreatePage
