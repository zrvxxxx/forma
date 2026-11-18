import { useTranslations } from 'next-intl'

import styles from './RestRow.module.scss'

const RestRow = ({
  restTime,
  timeMode,
  state,
  onClick,
}: {
  restTime: string
  timeMode: 'base' | 'custom'
  state: 'confirmed' | 'unconfirmed'
  onClick: () => void
}) => {
  const t = useTranslations('entities.workout')

  if (timeMode === 'base') {
    return state === 'unconfirmed' ? (
      <button
        type="button"
        className={`${styles.restRow} ${styles.restRowInteractive}`}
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
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
        <span className={styles.restLabel}>{t('restPerSet')}</span>
        <span className={styles.restValue}>{restTime}</span>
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
    ) : (
      <div className={`${styles.restRow}`}>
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
        <span className={styles.restLabel}>{t('restPerSet')}</span>
        <span className={styles.restValue}>{restTime}</span>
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
      </div>
    )
  }

  return (
    <div className={styles.restRow}>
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
      <span className={styles.restLabel}>{t('restPerSet')}</span>
      <span className={`${styles.restValue} ${styles.restBadge}`}>{t('custom')}</span>
    </div>
  )
}

export default RestRow
