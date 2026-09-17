import styles from './WorkoutCreatePage.module.scss'

const WorkoutCreatePage = () => {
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
          <h1 className={styles.title}>New Workout</h1>
        </header>

        <div className={styles.exercises}>
          <section className={styles.exercise} aria-label="Pull Ups">
            <div className={styles.exerciseHeader}>
              <h2 className={styles.exerciseName}>Pull Ups</h2>
              <button
                type="button"
                className={styles.completeButton}
                aria-label="Complete exercise"
              >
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
                <button
                  type="button"
                  className={styles.setEdit}
                  aria-label="Edit set"
                >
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
                <button
                  type="button"
                  className={styles.setEdit}
                  aria-label="Edit set"
                >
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
                <button
                  type="button"
                  className={styles.setEdit}
                  aria-label="Edit set"
                >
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

          <section className={styles.exercise} aria-label="Bench Press">
            <div className={styles.exerciseHeader}>
              <h2 className={styles.exerciseName}>Bench Press</h2>
              <button
                type="button"
                className={styles.completeButton}
                aria-label="Complete exercise"
              >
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
              <span className={styles.restLabel}>Rest per set</span>
              <span
                className={`${styles.badge} ${styles.badgeActive}`}
                aria-hidden="true"
              >
                Custom
              </span>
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
              <div className={styles.setWrap}>
                <div className={styles.set}>
                  <span className={styles.setText}>
                    <span className={styles.setNum}>10</span>
                    <span className={styles.setLabel}>repetitions</span>
                    <span className={styles.setDot} aria-hidden="true">
                      ·
                    </span>
                    <span className={styles.setNum}>80</span>
                    <span className={styles.setLabel}>kg</span>
                  </span>
                  <button
                    type="button"
                    className={styles.setEdit}
                    aria-label="Edit set"
                  >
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
                <span className={styles.setRest}>
                  <svg
                    viewBox="0 0 24 24"
                    width={12}
                    height={12}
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
                  03:00
                </span>
              </div>

              <div className={styles.setWrap}>
                <div className={`${styles.set} ${styles.setError}`}>
                  <input
                    className={styles.setInputInline}
                    type="text"
                    defaultValue="10!abc"
                    aria-invalid="true"
                    aria-label="Invalid set value"
                  />
                  <span className={styles.setWarn} aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      width={16}
                      height={16}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                      <path d="M12 9v4" />
                      <path d="M12 17h.01" />
                    </svg>
                  </span>
                </div>
              </div>

              <div className={styles.setWrap}>
                <div className={styles.set}>
                  <span className={styles.setText}>
                    <span className={styles.setNum}>8</span>
                    <span className={styles.setLabel}>repetitions</span>
                  </span>
                  <button
                    type="button"
                    className={styles.setEdit}
                    aria-label="Edit set"
                  >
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
                <span className={styles.setRest}>
                  <svg
                    viewBox="0 0 24 24"
                    width={12}
                    height={12}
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
                  01:00
                </span>
              </div>

              <input
                className={`${styles.set} ${styles.setInput}`}
                type="text"
                placeholder="reps!weight"
                aria-label="New set, repetitions and weight"
              />
            </div>
          </section>
        </div>

        <button type="button" className={styles.addExercise}>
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
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span>Add Exercise</span>
        </button>
      </div>

      <div className={styles.modalOverlay} role="presentation">
        <div
          className={styles.modal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-exercise-title"
        >
          <div className={styles.modalHeader}>
            <h3 id="new-exercise-title" className={styles.modalTitle}>
              New Exercise
            </h3>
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

          <div className={styles.field}>
            <label className={styles.fieldLabel} htmlFor="exercise-name">
              Exercise name
            </label>
            <input
              id="exercise-name"
              className={styles.input}
              type="text"
              placeholder="e.g. Pull Ups"
            />
          </div>

          <div className={styles.toggleRow}>
            <span className={styles.toggleLabel}>Custom rest after each set</span>
            <button
              type="button"
              role="switch"
              aria-checked="true"
              className={`${styles.switch} ${styles.switchOn}`}
              aria-label="Custom rest after each set"
            >
              <span className={styles.switchTrack}>
                <span className={styles.switchThumb} />
              </span>
            </button>
          </div>

          <div className={styles.modalActions}>
            <button type="button" className={styles.buttonGhost}>
              Cancel
            </button>
            <button type="button" className={styles.buttonPrimary}>
              Add exercise
            </button>
          </div>
        </div>
      </div>

      <div className={styles.modalOverlay} role="presentation">
        <div
          className={styles.modal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="rest-time-title"
        >
          <div className={styles.modalHeader}>
            <h3 id="rest-time-title" className={styles.modalTitle}>
              Rest Time
            </h3>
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

          <div className={styles.picker}>
            <div className={styles.pickerCol} aria-hidden="true">
              <span className={styles.pickerValue}>02</span>
              <span className={`${styles.pickerValue} ${styles.pickerSelected}`}>
                03
              </span>
              <span className={styles.pickerValue}>04</span>
            </div>
            <span className={styles.pickerColon} aria-hidden="true">
              :
            </span>
            <div className={styles.pickerCol} aria-hidden="true">
              <span className={styles.pickerValue}>59</span>
              <span className={`${styles.pickerValue} ${styles.pickerSelected}`}>
                00
              </span>
              <span className={styles.pickerValue}>01</span>
            </div>
          </div>

          <div className={styles.pickerUnits} aria-hidden="true">
            <span className={styles.pickerUnit}>Min</span>
            <span className={styles.pickerUnit}>Sec</span>
          </div>

          <div className={styles.modalActions}>
            <button type="button" className={styles.buttonPrimary}>
              Save
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

export default WorkoutCreatePage