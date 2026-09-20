'use client'

import { useRouter } from 'next/navigation'

import styles from './BackButton.module.scss'

const BackButton = () => {
  const router = useRouter()

  return (
    <button
      type="button"
      className={styles.iconButton}
      aria-label="Back"
      onClick={() => router.back()}
    >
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
  )
}

export default BackButton
