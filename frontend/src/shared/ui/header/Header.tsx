import styles from './Header.module.scss'

const Header = ({ title }: { title: string }) => {
  return (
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
      <h1 className={styles.title}>{title}</h1>
    </header>
  )
}

export default Header