import styles from './WorkoutControls.module.scss'

const WorkoutControls = () => {
  return (
      <div className={styles.workoutControls}>
        {['Set workout date', 'Mark for next workout', 'Review workout'].map((label) => (
          <div className={styles.toggleRow} key={label}>
            <span className={styles.toggleLabel}>{label}</span>
            <button
              type="button"
              role="switch"
              aria-checked="false"
              aria-label={label}
              className={styles.switch}
            >
              <span className={styles.switchTrack}>
                <span className={styles.switchThumb} />
              </span>
            </button>
          </div>
        ))}
      </div>
  )
}

export default WorkoutControls
