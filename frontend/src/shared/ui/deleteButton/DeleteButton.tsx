import styles from './DeleteButton.module.scss'

const DeleteButton = ({ ariaLabel, onClick }: { ariaLabel: string, onClick: () => void }) => {
  return (
    <button type="button" className={styles.setDelete} aria-label={ariaLabel} onClick={onClick}>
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
        <path d="M3 6h18" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <path d="M10 11v6" />
        <path d="M14 11v6" />
      </svg>
    </button>
  )
}

export default DeleteButton
