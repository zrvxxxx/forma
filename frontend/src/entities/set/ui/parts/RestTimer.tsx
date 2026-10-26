import styles from './RestTimer.module.scss'

const RestTimer = ({
  timeMode,
  state,
  restTime,
  onClick,
}: {
  timeMode: string
  state: string
  restTime: string | undefined 
  onClick: () => void
}) => {
  if (timeMode === 'base') {
    return null
  }

  return state === 'input' ? (
    <button type="button" className={styles.setRestTimer} onClick={onClick}>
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
      {restTime}
    </button>
  ) : (
    <div className={styles.setRestTimer}>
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
      {restTime}
    </div>
  )
}

export default RestTimer
