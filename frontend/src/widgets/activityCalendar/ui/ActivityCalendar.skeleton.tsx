import styles from './ActivityCalendar.module.scss'

interface ActivityCalendarSkeletonProps {
  label?: string
}

const ActivityCalendarSkeleton = ({ label }: ActivityCalendarSkeletonProps) => (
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

      <span className={`skeleton ${styles.skeletonStreak}`} />
    </div>

    <span className={`skeleton ${styles.skeletonYears}`} />

    <div className={styles.metrics}>
      {[0, 1, 2].map((item) => (
        <div className={styles.metric} key={item}>
          <span className={`skeleton ${styles.skeletonMetricValue}`} />
          <span className={`skeleton ${styles.skeletonMetricLabel}`} />
        </div>
      ))}
    </div>

    <div className={styles.calendar}>
      <span className={`skeleton ${styles.skeletonCalendar}`} />
      <span className={`skeleton ${styles.skeletonCalendarMobile}`} />
    </div>
  </section>
)

export default ActivityCalendarSkeleton
