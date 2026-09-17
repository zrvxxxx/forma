import styles from './WorkoutsHistoryPage.module.scss'

const WorkoutsHistoryPage = () => {
  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <div className={styles.container}>
        <header className={styles.header}>
          <button type="button" className={styles.iconButton} aria-label="Back">
            <svg
              viewBox="0 0 24 24"
              width={18}
              height={18}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
          </button>
          <h1 className={styles.title}>History</h1>
        </header>

        <section className={styles.month} aria-labelledby="month-september">
          <h2 id="month-september" className={styles.monthTitle}>
            September 2026
          </h2>

          <ul className={styles.list}>
            <li>
              <button
                type="button"
                className={`spotlight-card ${styles.workout}`}
              >
                <span className={styles.workoutText}>
                  <span className={styles.workoutDate}>Fri, Sep 12</span>
                  <span className={styles.workoutName}>Push Day</span>
                  <span className={styles.workoutMeta}>
                    4 Exercises <span aria-hidden="true">·</span> 21 Sets
                    <span aria-hidden="true">·</span> 47 min
                  </span>
                </span>
                <svg
                  className={styles.workoutChevron}
                  viewBox="0 0 24 24"
                  width={18}
                  height={18}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </li>

            <li>
              <button
                type="button"
                className={`spotlight-card ${styles.workout}`}
              >
                <span className={styles.workoutText}>
                  <span className={styles.workoutDate}>Wed, Sep 10</span>
                  <span className={styles.workoutName}>Pull Day</span>
                  <span className={styles.workoutMeta}>
                    3 Exercises <span aria-hidden="true">·</span> 15 Sets
                    <span aria-hidden="true">·</span> 38 min
                  </span>
                </span>
                <svg
                  className={styles.workoutChevron}
                  viewBox="0 0 24 24"
                  width={18}
                  height={18}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </li>

            <li>
              <button
                type="button"
                className={`spotlight-card ${styles.workout}`}
              >
                <span className={styles.workoutText}>
                  <span className={styles.workoutDate}>Mon, Sep 8</span>
                  <span className={styles.workoutName}>Legs</span>
                  <span className={styles.workoutMeta}>
                    4 Exercises <span aria-hidden="true">·</span> 18 Sets
                    <span aria-hidden="true">·</span> 52 min
                  </span>
                </span>
                <svg
                  className={styles.workoutChevron}
                  viewBox="0 0 24 24"
                  width={18}
                  height={18}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </li>
          </ul>
        </section>

        <section className={styles.month} aria-labelledby="month-august">
          <h2 id="month-august" className={styles.monthTitle}>
            August 2026
          </h2>

          <ul className={styles.list}>
            <li>
              <button
                type="button"
                className={`spotlight-card ${styles.workout}`}
              >
                <span className={styles.workoutText}>
                  <span className={styles.workoutDate}>Sat, Aug 30</span>
                  <span className={styles.workoutName}>Full Body</span>
                  <span className={styles.workoutMeta}>
                    5 Exercises <span aria-hidden="true">·</span> 20 Sets
                    <span aria-hidden="true">·</span> 55 min
                  </span>
                </span>
                <svg
                  className={styles.workoutChevron}
                  viewBox="0 0 24 24"
                  width={18}
                  height={18}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </li>

            <li>
              <button
                type="button"
                className={`spotlight-card ${styles.workout}`}
              >
                <span className={styles.workoutText}>
                  <span className={styles.workoutDate}>Thu, Aug 28</span>
                  <span className={styles.workoutName}>Push Day</span>
                  <span className={styles.workoutMeta}>
                    3 Exercises <span aria-hidden="true">·</span> 12 Sets
                    <span aria-hidden="true">·</span> 33 min
                  </span>
                </span>
                <svg
                  className={styles.workoutChevron}
                  viewBox="0 0 24 24"
                  width={18}
                  height={18}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </li>
          </ul>
        </section>
      </div>

      <div className={styles.modalOverlay} role="presentation">
        <div
          className={styles.modal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="workout-detail-title"
        >
          <div className={styles.detailHeader}>
            <div>
              <h3 id="workout-detail-title" className={styles.detailTitle}>
                Push Day
              </h3>
              <span className={styles.detailDate}>Fri, Sep 12 · 47 min</span>
            </div>
            <button type="button" className={styles.iconButton} aria-label="Close">
              <svg
                viewBox="0 0 24 24"
                width={18}
                height={18}
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className={styles.detailBody}>
            <section aria-labelledby="detail-exercises-title">
              <h4 id="detail-exercises-title" className={styles.detailSectionTitle}>
                Exercises
              </h4>

              <ul className={styles.exerciseList}>
                <li className={styles.exerciseItem}>
                  <div className={styles.exerciseHead}>
                    <span className={styles.exerciseName}>Bench Press</span>
                    <span className={styles.exerciseSummary}>3 sets</span>
                  </div>
                  <ul className={styles.setList}>
                    <li className={styles.setItem}>
                      <span className={styles.setTag}>Set 1</span>
                      <span className={styles.setValue}>80 kg × 10</span>
                      <span className={styles.setRest}>03:00</span>
                    </li>
                    <li className={styles.setItem}>
                      <span className={styles.setTag}>Set 2</span>
                      <span className={styles.setValue}>80 kg × 8</span>
                      <span className={styles.setRest}>03:00</span>
                    </li>
                    <li className={styles.setItem}>
                      <span className={styles.setTag}>Set 3</span>
                      <span className={styles.setValue}>85 kg × 6</span>
                      <span className={styles.setRest}>03:00</span>
                    </li>
                  </ul>
                </li>

                <li className={styles.exerciseItem}>
                  <div className={styles.exerciseHead}>
                    <span className={styles.exerciseName}>Overhead Press</span>
                    <span className={styles.exerciseSummary}>3 sets</span>
                  </div>
                  <ul className={styles.setList}>
                    <li className={styles.setItem}>
                      <span className={styles.setTag}>Set 1</span>
                      <span className={styles.setValue}>50 kg × 8</span>
                      <span className={styles.setRest}>02:30</span>
                    </li>
                    <li className={styles.setItem}>
                      <span className={styles.setTag}>Set 2</span>
                      <span className={styles.setValue}>50 kg × 8</span>
                      <span className={styles.setRest}>03:00</span>
                    </li>
                    <li className={styles.setItem}>
                      <span className={styles.setTag}>Set 3</span>
                      <span className={styles.setValue}>50 kg × 7</span>
                      <span className={styles.setRest}>03:00</span>
                    </li>
                  </ul>
                </li>

                <li className={styles.exerciseItem}>
                  <div className={styles.exerciseHead}>
                    <span className={styles.exerciseName}>Triceps Pushdown</span>
                    <span className={styles.exerciseSummary}>3 sets</span>
                  </div>
                  <ul className={styles.setList}>
                    <li className={styles.setItem}>
                      <span className={styles.setTag}>Set 1</span>
                      <span className={styles.setValue}>30 kg × 12</span>
                      <span className={styles.setRest}>01:30</span>
                    </li>
                    <li className={styles.setItem}>
                      <span className={styles.setTag}>Set 2</span>
                      <span className={styles.setValue}>30 kg × 12</span>
                      <span className={styles.setRest}>02:00</span>
                    </li>
                    <li className={styles.setItem}>
                      <span className={styles.setTag}>Set 3</span>
                      <span className={styles.setValue}>32.5 kg × 10</span>
                      <span className={styles.setRest}>02:00</span>
                    </li>
                  </ul>
                </li>
              </ul>
            </section>

            <section aria-labelledby="detail-next-title">
              <h4 id="detail-next-title" className={styles.detailSectionTitle}>
                Next Session
              </h4>
              <p className={`${styles.note} ${styles.notePlan}`}>
                Add 2.5 kg to bench press and try to hit 10 reps on the third set.
              </p>
            </section>

            <section aria-labelledby="detail-review-title">
              <h4 id="detail-review-title" className={styles.detailSectionTitle}>
                Review
              </h4>
              <p className={styles.note}>
                Felt strong today. The last two sets of bench press were the
                heaviest, everything else stayed comfortable.
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  )
}

export default WorkoutsHistoryPage