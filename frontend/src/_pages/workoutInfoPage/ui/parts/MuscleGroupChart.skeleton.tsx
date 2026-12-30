import styles from './MuscleGroupChart.module.scss'

interface MuscleGroupChartSkeletonProps {
  label?: string
}

const MuscleGroupChartSkeleton = ({ label }: MuscleGroupChartSkeletonProps) => (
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
    </div>

    <div className={styles.skeletonChart}>
      <span className={`skeleton ${styles.skeletonChartShape}`} />
    </div>
  </section>
)

export default MuscleGroupChartSkeleton
