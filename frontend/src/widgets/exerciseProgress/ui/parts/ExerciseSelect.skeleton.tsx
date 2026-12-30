import styles from './ExerciseSelect.module.scss'

interface ExerciseSelectSkeletonProps {
  label?: string
}

const ExerciseSelectSkeleton = ({ label }: ExerciseSelectSkeletonProps) => (
  <section
    className={styles.card}
    role={label ? 'status' : undefined}
    aria-label={label}
    aria-live={label ? 'polite' : undefined}
    aria-hidden={label ? undefined : true}
  >
    <div className={styles.header}>
      <div className={styles.skeletonHeading}>
        <span className={`skeleton ${styles.skeletonTitle}`} />
        <span className={`skeleton ${styles.skeletonCaption}`} />
      </div>

      <span className={`skeleton ${styles.skeletonBadge}`} />
    </div>

    <div className={styles.selectWrapper}>
      <span className={`skeleton ${styles.skeletonSelect}`} />
    </div>
  </section>
)

export default ExerciseSelectSkeleton
