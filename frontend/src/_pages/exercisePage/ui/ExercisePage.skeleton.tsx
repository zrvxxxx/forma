import { Container, HeaderSkeleton } from '@/shared/ui'

import styles from './ExercisePage.module.scss'

interface ExercisePageSkeletonProps {
  label?: string
}

const ExercisePageSkeleton = ({ label }: ExercisePageSkeletonProps) => (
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

        <div className={styles.exercise}>
          <div className={styles.skeletonCard}>
            <span className={`skeleton ${styles.skeletonEyebrow}`} />
            <span className={`skeleton ${styles.skeletonHeading}`} />
            <span className={`skeleton ${styles.skeletonDescription}`} />

            <div className={styles.skeletonPills}>
              <span className={`skeleton ${styles.skeletonPill}`} />
              <span className={`skeleton ${styles.skeletonPill}`} />
              <span className={`skeleton ${styles.skeletonPill}`} />
            </div>
          </div>

          <div className={styles.insights}>
            <div className={styles.skeletonCard}>
              <span className={`skeleton ${styles.skeletonCardTitle}`} />
              <span className={`skeleton ${styles.skeletonChart}`} />
            </div>

            <div className={styles.skeletonCard}>
              <span className={`skeleton ${styles.skeletonCardTitle}`} />
              <span className={`skeleton ${styles.skeletonChart}`} />
            </div>
          </div>

          <div className={styles.skeletonCard}>
            <span className={`skeleton ${styles.skeletonCardTitle}`} />
            <span className={`skeleton ${styles.skeletonMuscles}`} />
          </div>

          <span className={`skeleton ${styles.skeletonMedia}`} />
        </div>
      </div>
    </Container>
  </main>
)

export default ExercisePageSkeleton
