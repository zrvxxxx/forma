import EditButton from '@/shared/ui/editButton'

import styles from './SetInput.module.scss'

const SetInput = ({ timeMode = 'base' }) => {
  const restTimer = timeMode === 'custom' ? (
    <button type="button" className={styles.setRestTimer}>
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
    </button>
  ) : null

  return (
    <>
      <div className={styles.setBlock}>
        <input
          className={`${styles.set} ${styles.setInput}`}
          type="text"
          placeholder="reps!weight"
          aria-label="New set, repetitions and weight"
        />
        {restTimer}
      </div>
    </>
  )
  
  return (
    <div className={styles.setBlock}>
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
        <EditButton />
      </div>
      {restTimer}
    </div>
  )
}

export default SetInput