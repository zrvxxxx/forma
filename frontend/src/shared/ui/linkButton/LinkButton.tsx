'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'

import ArrowLeftIcon from '../arrowLeftIcon/ArrowLeftIcon'

import styles from './LinkButton.module.scss'

const LinkButton = ({
  children,
  href = '#',
  onClick,
  onMouseDown,
}: {
  children?: React.ReactNode
  href?: string
  onClick?: () => void
  onMouseDown?: () => void
}) => {
  const router = useRouter()

  if (onClick || onMouseDown) {
    return (
      <button
        type="button"
        className={styles.setConfirm}
        aria-label="Confirm set"
        onMouseDown={onMouseDown}
        onClick={onClick}
      >
        {children}
      </button>
    )
  }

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
      <ArrowLeftIcon />
    </Link>
  )
}

export default LinkButton
