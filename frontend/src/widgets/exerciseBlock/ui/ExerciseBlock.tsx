import { useState } from 'react'

import SetInput from '@/entities/set'
import RestTimeAddModal from '@/features/addRestTimeModal'

import type { ExerciseCreateBlockProps } from '../model/types'

import styles from './ExerciseBlock.module.scss'

const ExerciseBlock = ({ title, timeMode = 'base' }: ExerciseCreateBlockProps) => {
  const [isModalActive, setIsModalActive] = useState<boolean>(false)

  const [restTime, setRestTime] = useState<string>('01:00')

  const restRow =
    timeMode === 'base' ? (
      <button
        type="button"
        className={`${styles.restRow} ${styles.restRowInteractive}`}
        onClick={() => setIsModalActive(true)}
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
        <span className={styles.restLabel}>Rest</span>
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
        <span className={styles.restLabel}>Rest per set</span>
        <span className={`${styles.restBadge} ${styles.restBadgeActive}`} aria-hidden="true">
          Custom
        </span>
      </div>
    )

  return (
    <>
      <section className={styles.exercise} aria-label={title}>
        <div className={styles.exerciseHeader}>
          <h2 className={styles.exerciseName}>{title}</h2>
          <button type="button" className={styles.completeButton} aria-label="Complete exercise">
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
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>

        {restRow}

        <div className={styles.sets}>
          <SetInput timeMode={timeMode} />
        </div>
      </section>

      {isModalActive ? (
        <RestTimeAddModal
          setIsModalActive={setIsModalActive}
          initialTime={restTime}
          setTime={setRestTime}
        />
      ) : null}
    </>
  )
}

export default ExerciseBlock
