import styles from './WorkoutCreate.module.scss'

interface WorkoutCreateSkeletonProps {
  label?: string
}

const WorkoutCreateSkeleton = ({ label }: WorkoutCreateSkeletonProps) => (
  <div
    role={label ? 'status' : undefined}
    aria-label={label}
    aria-live={label ? 'polite' : undefined}
    aria-hidden={label ? undefined : true}
  >
    <div className={styles.skeletonControls}>
      {[0, 1, 2].map((item) => (
        <div className={styles.skeletonControlRow} key={item}>
          <span className={`skeleton ${styles.skeletonControlLabel}`} />
          <span className={`skeleton ${styles.skeletonSwitch}`} />
        </div>
      ))}
    </div>

    <div className={styles.skeletonEmpty}>
      <span className={`skeleton ${styles.skeletonEmptyIcon}`} />
      <span className={`skeleton ${styles.skeletonEmptyText}`} />
    </div>

    <span className={`skeleton ${styles.skeletonButton}`} />
  </div>
)

export default WorkoutCreateSkeleton
