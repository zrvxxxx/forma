import styles from './ExerciseStatsChart.module.scss'

interface ExerciseStatsChartSkeletonProps {
  label?: string
}

const ExerciseStatsChartSkeleton = ({ label }: ExerciseStatsChartSkeletonProps) => (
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

    <div className={styles.metrics}>
      {[0, 1, 2].map((item) => (
        <div className={styles.metric} key={item}>
          <span className={`skeleton ${styles.skeletonMetricValue}`} />
          <span className={`skeleton ${styles.skeletonMetricLabel}`} />
        </div>
      ))}
    </div>

    <span className={`skeleton ${styles.skeletonChart}`} />

    <div className={styles.skeletonLegend}>
      <span className={`skeleton ${styles.skeletonLegendItem}`} />
      <span className={`skeleton ${styles.skeletonLegendItem}`} />
      <span className={`skeleton ${styles.skeletonLegendItem}`} />
    </div>
  </section>
)

export default ExerciseStatsChartSkeleton
