'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'

import styles from './BackLink.module.scss'

const BackLink = ({ href = '#' }) => {
  const router = useRouter()

  return (
    <Link
      href={href}
      aria-label="Back"
      className={styles.iconLink}
      onClick={(e) => {
        if (href === '#') {
          e.preventDefault()
          router.back()
        }
      }}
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
    </Link>
  )
}

export default BackLink
