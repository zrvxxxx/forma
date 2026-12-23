import type { MuscleGroup } from '@/entities/exercise/model/types'

import styles from './ExerciseOverview.module.scss'

interface ExerciseOverviewCopy {
  overview: {
    eyebrow: string
    caption: string
  }
  metrics: {
    totalMuscles: string
    primaryMuscles: string
    groups: string
  }
  groups: Record<MuscleGroup, string>
}

interface ExerciseOverviewProps {
  primaryGroup: MuscleGroup
  totalMuscles: number
  primaryMusclesCount: number
  groupsCount: number
  copy: ExerciseOverviewCopy
}

const ExerciseOverview = ({
  primaryGroup,
  totalMuscles,
  primaryMusclesCount,
  groupsCount,
  copy,
}: ExerciseOverviewProps) => (
  <section className={styles.overview} aria-labelledby="exercise-primary-group">
    <div className={styles.overviewMain}>
      <span className={styles.eyebrow}>{copy.overview.eyebrow}</span>
      <h2 id="exercise-primary-group" className={styles.primaryGroup}>
        {copy.groups[primaryGroup]}
      </h2>
      <p className={styles.primaryCaption}>{copy.overview.caption}</p>
    </div>

    <dl className={styles.metrics}>
      <div className={styles.metric}>
        <dt className={styles.metricLabel}>{copy.metrics.totalMuscles}</dt>
        <dd className={styles.metricValue}>{totalMuscles}</dd>
      </div>
      <div className={styles.metric}>
        <dt className={styles.metricLabel}>{copy.metrics.primaryMuscles}</dt>
        <dd className={styles.metricValue}>{primaryMusclesCount}</dd>
      </div>
      <div className={styles.metric}>
        <dt className={styles.metricLabel}>{copy.metrics.groups}</dt>
        <dd className={styles.metricValue}>{groupsCount}</dd>
      </div>
    </dl>
  </section>
)

export default ExerciseOverview
