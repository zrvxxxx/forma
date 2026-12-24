'use client'

import { useTranslations } from 'next-intl'

import useDeleteWorkout from '../model/useDeleteWorkout'

import styles from './DeleteWorkout.module.scss'

const DeleteWorkout = ({ id }: { id: string }) => {
  const t = useTranslations('features.deleteWorkout')

  const { onClick } = useDeleteWorkout(id)

  return (
    <button onClick={onClick} type="button" className={styles.button}>
      <svg
        viewBox="0 0 24 24"
        width={16}
        height={16}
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

      <span>{t('button')}</span>
    </button>
  )
}

export default DeleteWorkout
