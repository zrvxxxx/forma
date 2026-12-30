import styles from './ExercisesList.module.scss'

interface ExercisesListSkeletonProps {
  label?: string
}

const ExercisesListSkeleton = ({ label }: ExercisesListSkeletonProps) => (
  <div
    role={label ? 'status' : undefined}
    aria-label={label}
    aria-live={label ? 'polite' : undefined}
    aria-hidden={label ? undefined : true}
  >
    <span className={`skeleton ${styles.skeletonSearch}`} />

    <div className={styles.skeletonList}>
      {[0, 1, 2, 3, 4].map((item) => (
        <span className={`skeleton ${styles.skeletonItem}`} key={item} />
      ))}
    </div>
  </div>
)

export default ExercisesListSkeleton
