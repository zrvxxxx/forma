import styles from './ConfirmButton.module.scss'

const ConfirmButton = ({
  onClick,
  onMouseDown,
}: {
  onClick: () => void
  onMouseDown?: () => void
}) => {
  return (
    <button
      type="button"
      className={styles.setConfirm}
      aria-label="Confirm set"
      onMouseDown={onMouseDown}
      onClick={onClick}
    >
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
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </button>
  )
}

export default ConfirmButton
