import { useTranslations } from 'next-intl'

import { Container, Header } from '@/shared/ui'
import ExerciseProgress from '@/widgets/exerciseProgress'

import ActivityCalendarCard from './parts/ActivityCalendarCard'
import styles from './StatisticsPage.module.scss'

const StatisticsPage = () => {
  const t = useTranslations('statistics')

  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container width="860px">
        <Header title={t('title')} href="/" />

        <div className={styles.content}>
          <ActivityCalendarCard />
          <ExerciseProgress />
        </div>
      </Container>
    </main>
  )
}

export default StatisticsPage
