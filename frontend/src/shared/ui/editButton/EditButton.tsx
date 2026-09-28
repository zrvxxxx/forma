import styles from './EditButton.module.scss'

const EditButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <button
      type="button"
      className={styles.setEdit}
      aria-label="Edit set"
      onClick={onClick}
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
  )
}

export default EditButton