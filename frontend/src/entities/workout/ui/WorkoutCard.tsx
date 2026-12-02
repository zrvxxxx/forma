'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'

import type { WorkoutCardProps } from '../model/types'

import WorkoutInfoModal from './parts/WorkoutInfoModal'
import styles from './WorkoutCard.module.scss'

const WorkoutCard = (props: WorkoutCardProps) => {
  const { workout } = props

  const t = useTranslations('entities.workout')
  const [isModalActive, setIsModalActive] = useState(false)

  return (
    <>
      {isModalActive ? (
        <WorkoutInfoModal workout={workout} setIsActive={() => setIsModalActive(false)} />
      ) : null}
      <button
        type="button"
        className={`spotlight-card ${styles.workout}`}
        onClick={() => setIsModalActive(true)}
      >
        <span className={styles.workoutText}>
          <span className={styles.workoutDate}>{workout.date}</span>
        </span>
        <span className={styles.workoutRight}>
          <span className={styles.workoutName}>
            {workout?.name ? (
              <>
                <span className={styles.workoutNameLabel}>{t('workoutName')}</span>
                <span className={styles.workoutNameValue}>{workout.name}</span>
              </>
            ) : (
              <>
                <span className={`${styles.workoutNameLabel} ${styles.workoutPlaceholder}`}>.</span>
                <span className={`${styles.workoutNameValue} ${styles.workoutPlaceholder}`}>.</span>
              </>
            )}
          </span>
          <svg
            className={styles.workoutChevron}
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
            <path d="m9 18 6-6-6-6" />
          </svg>
        </span>
      </button>
    </>
  )
}

export default WorkoutCard
