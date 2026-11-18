'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'

import ArrowLeftIcon from '../arrowLeftIcon/ArrowLeftIcon'

import styles from './LinkButton.module.scss'

const LinkButton = ({
  children,
  href = '#',
  onClick,
  onMouseDown,
  ariaLabel,
  width = '',
  height = '',
}: {
  children?: React.ReactNode
  href?: string
  onClick?: () => void
  onMouseDown?: () => void
  ariaLabel?: string
  width?: string
  height?: string
}) => {
  const t = useTranslations('common')
  const router = useRouter()

  if (onClick || onMouseDown) {
    return (
      <button
        type="button"
        style={{ width: width, height: height }}
        className={styles.setConfirm}
        aria-label={ariaLabel ?? t('confirm')}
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
      aria-label={t('back')}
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
