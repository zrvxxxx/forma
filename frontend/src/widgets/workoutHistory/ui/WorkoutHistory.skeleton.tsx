import styles from './WorkoutHistory.module.scss'

interface WorkoutHistorySkeletonProps {
  label?: string
}

const WorkoutHistorySkeleton = ({ label }: WorkoutHistorySkeletonProps) => (
  <div
    role={label ? 'status' : undefined}
    aria-label={label}
    aria-live={label ? 'polite' : undefined}
    aria-hidden={label ? undefined : true}
  >
    <div className={styles.month}>
      <div className={styles.skeletonMonthTitle}>
        <span className={`skeleton ${styles.skeletonMonthName}`} />
        <span className={`skeleton ${styles.skeletonMonthYear}`} />
      </div>

      <div className={styles.skeletonList}>
        {[0, 1, 2, 3, 4].map((item) => (
          <span className={`skeleton ${styles.skeletonCard}`} key={item} />
        ))}
      </div>
    </div>
  </div>
)

export default WorkoutHistorySkeleton
