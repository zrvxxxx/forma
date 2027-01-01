import { Container, HeaderSkeleton } from '@/shared/ui'
import { ActivityCalendarSkeleton } from '@/widgets/activityCalendar'
import { ExerciseProgressSkeleton } from '@/widgets/exerciseProgress'

import styles from './StatisticsPage.module.scss'

interface StatisticsPageSkeletonProps {
  label?: string
}

const StatisticsPageSkeleton = ({ label }: StatisticsPageSkeletonProps) => (
  <main className="app-viewport">
    <div className="ambient-glow" aria-hidden="true" />
    <Container width="860px">
      <div
        role={label ? 'status' : undefined}
        aria-label={label}
        aria-live={label ? 'polite' : undefined}
        aria-hidden={label ? undefined : true}
      >
        <HeaderSkeleton />

        <div className={styles.content}>
          <ActivityCalendarSkeleton />
          <ExerciseProgressSkeleton />
        </div>
      </div>
    </Container>
  </main>
)

export default StatisticsPageSkeleton
