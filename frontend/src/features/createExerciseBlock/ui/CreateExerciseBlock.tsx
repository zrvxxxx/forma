import styles from './CreateExerciseBlock.module.scss'

const CreateExerciseBlock = () => {
  return (
    <section className={styles.exercise} aria-label="Pull Ups">
      <div className={styles.exerciseHeader}>
        <h2 className={styles.exerciseName}>Pull Ups</h2>
        <button type="button" className={styles.completeButton} aria-label="Complete exercise">
          <svg
            viewBox="0 0 24 24"
            width={16}
            height={16}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>

      <button type="button" className={styles.restRow}>
        <svg
          viewBox="0 0 24 24"
          width={15}
          height={15}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
        <span className={styles.restLabel}>Rest</span>
        <span className={styles.restValue}>03:00</span>
        <span className={styles.restCaret} aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            width={15}
            height={15}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </button>

      <div className={styles.sets}>
        <div className={styles.set}>
          <span className={styles.setText}>
            <span className={styles.setNum}>10</span>
            <span className={styles.setLabel}>repetitions</span>
            <span className={styles.setDot} aria-hidden="true">
              ·
            </span>
            <span className={styles.setNum}>20</span>
            <span className={styles.setLabel}>kg</span>
          </span>
          <button type="button" className={styles.setEdit} aria-label="Edit set">
            <svg
              viewBox="0 0 24 24"
              width={14}
              height={14}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
            </svg>
          </button>
        </div>

        <div className={styles.set}>
          <span className={styles.setText}>
            <span className={styles.setNum}>10</span>
            <span className={styles.setLabel}>repetitions</span>
            <span className={styles.setDot} aria-hidden="true">
              ·
            </span>
            <span className={styles.setNum}>20</span>
            <span className={styles.setLabel}>kg</span>
          </span>
          <button type="button" className={styles.setEdit} aria-label="Edit set">
            <svg
              viewBox="0 0 24 24"
              width={14}
              height={14}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
            </svg>
          </button>
        </div>

        <div className={styles.set}>
          <span className={styles.setText}>
            <span className={styles.setNum}>10</span>
            <span className={styles.setLabel}>repetitions</span>
          </span>
          <button type="button" className={styles.setEdit} aria-label="Edit set">
            <svg
              viewBox="0 0 24 24"
              width={14}
              height={14}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
            </svg>
          </button>
        </div>

        <input
          className={`${styles.set} ${styles.setInput}`}
          type="text"
          placeholder="reps!weight"
          aria-label="New set, repetitions and weight"
        />
      </div>
    </section>
  )
}

export default CreateExerciseBlock
