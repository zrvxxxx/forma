import { useTranslations } from 'next-intl'

import { Container, Header } from '@/shared/ui'
import WorkoutHistory from '@/widgets/workoutHistory'

const WorkoutHistoryPage = () => {
  const t = useTranslations('pages')

  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container>
        <Header title={t('history')} href="/" />

        <WorkoutHistory />
      </Container>
    </main>
  )
}

export default WorkoutHistoryPage
