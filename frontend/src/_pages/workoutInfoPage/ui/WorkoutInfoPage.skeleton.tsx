import { Container, HeaderSkeleton } from '@/shared/ui'

import MuscleGroupChartSkeleton from './parts/MuscleGroupChart.skeleton'
import styles from './WorkoutInfoPage.module.scss'

interface WorkoutInfoPageSkeletonProps {
  label?: string
}

const WorkoutInfoPageSkeleton = ({ label }: WorkoutInfoPageSkeletonProps) => (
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

        <article className={styles.workout}>
          <section className={styles.overview}>
            <div className={styles.overviewMain}>
              <span className={`skeleton ${styles.skeletonLabel}`} />
              <span className={`skeleton ${styles.skeletonDate}`} />
            </div>

            <div className={styles.metrics}>
              {[0, 1, 2].map((item) => (
                <div className={styles.metric} key={item}>
                  <span className={`skeleton ${styles.skeletonMetricLabel}`} />
                  <span className={`skeleton ${styles.skeletonMetricValue}`} />
                </div>
              ))}
            </div>
          </section>

          <MuscleGroupChartSkeleton />

          <div className={styles.layout}>
            <section>
              <div className={styles.skeletonSectionHead}>
                <span className={`skeleton ${styles.skeletonSectionTitle}`} />
              </div>

              <div className={styles.exerciseList}>
                {[0, 1].map((item) => (
                  <div className={styles.skeletonExerciseCard} key={item}>
                    <div className={styles.skeletonExerciseHead}>
                      <span className={`skeleton ${styles.skeletonExerciseName}`} />
                      <span className={`skeleton ${styles.skeletonMetaPill}`} />
                    </div>

                    {[0, 1, 2].map((set) => (
                      <div className={styles.skeletonSetRow} key={set}>
                        <span className={`skeleton ${styles.skeletonSetIndex}`} />
                        <span className={`skeleton ${styles.skeletonSetValues}`} />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </section>

            <aside className={styles.aside}>
              <div className={styles.skeletonNoteCard}>
                <span className={`skeleton ${styles.skeletonNoteTitle}`} />
                <span className={`skeleton ${styles.skeletonNoteLine}`} />
                <span className={`skeleton ${styles.skeletonNoteLine}`} />
              </div>
            </aside>
          </div>

          <div className={styles.actions}>
            <span className={`skeleton ${styles.skeletonAction}`} />
          </div>
        </article>
      </div>
    </Container>
  </main>
)

export default WorkoutInfoPageSkeleton
