import styles from './ExerciseAddModal.module.scss'

const ExerciseAddModal = () => {
  return (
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
  )
}

export default ExerciseAddModal