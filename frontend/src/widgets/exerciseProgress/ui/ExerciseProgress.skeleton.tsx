import styles from './ExerciseProgress.module.scss'
import ExerciseSelectSkeleton from './parts/ExerciseSelect.skeleton'
import ExerciseStatsChartSkeleton from './parts/ExerciseStatsChart.skeleton'

interface ExerciseProgressSkeletonProps {
  label?: string
}

const ExerciseProgressSkeleton = ({ label }: ExerciseProgressSkeletonProps) => (
  <div
    className={styles.skeleton}
    role={label ? 'status' : undefined}
    aria-label={label}
    aria-live={label ? 'polite' : undefined}
    aria-hidden={label ? undefined : true}
  >
    <ExerciseSelectSkeleton />
    <ExerciseStatsChartSkeleton />
  </div>
)

export default ExerciseProgressSkeleton
