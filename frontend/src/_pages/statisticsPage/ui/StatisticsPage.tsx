import { useTranslations } from 'next-intl'

import { Container, Header } from '@/shared/ui'
import ActivityCalendar from '@/widgets/activityCalendar'
import ExerciseProgress from '@/widgets/exerciseProgress'

import styles from './StatisticsPage.module.scss'

const StatisticsPage = () => {
  const t = useTranslations('statistics')

  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container width="860px">
        <Header title={t('title')} href="/" />

        <div className={styles.content}>
          <ActivityCalendar />
          <ExerciseProgress />
        </div>
      </Container>
    </main>
  )
}

export default StatisticsPage
