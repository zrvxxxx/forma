'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useState } from 'react'

import type { WorkoutCardProps } from '../model/types'

import WorkoutInfoModal from './parts/WorkoutInfoModal'
import styles from './WorkoutCard.module.scss'

const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)

const formatWorkoutDate = (date: string | null, locale: string) => {
  if (!date) {
    return null
  }

  const [year, month, day] = date.slice(0, 10).split('-').map(Number)

  if (!year || !month || !day) {
    return null
  }

  const value = new Date(Date.UTC(year, month - 1, day))
  const monthName = new Intl.DateTimeFormat(locale, {
    month: 'long',
    timeZone: 'UTC',
  }).format(value)
  const weekday = new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    timeZone: 'UTC',
  }).format(value)

  return {
    day: String(day).padStart(2, '0'),
    month: capitalize(monthName),
    weekday: capitalize(weekday),
  }
}

const WorkoutCard = (props: WorkoutCardProps) => {
  const { workout } = props

  const t = useTranslations('entities.workout')
  const locale = useLocale()
  const [isModalActive, setIsModalActive] = useState(false)

  const formattedDate = formatWorkoutDate(workout.date, locale)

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
        <span className={styles.workoutDate}>
          {formattedDate ? (
            <>
              <span className={styles.workoutDay}>{formattedDate.day}</span>{' '}
              <span className={styles.workoutDateMeta}>
                <span className={styles.workoutMonth}>
                  {formattedDate.month}
                </span>{' '}
                <span className={styles.workoutWeekday}>{formattedDate.weekday}</span>
              </span>
            </>
          ) : (
            <span className={styles.workoutDateFallback}>{workout.date ?? '—'}</span>
          )}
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
