'use client'

import { useState } from 'react'

import { SecondButton, ConfirmButton, DeleteButton, EditButton, PlusSvg } from '@/shared/ui'

import type { ExerciseBlockProps } from '../../model/types'

import styles from './ExerciseBlock.module.scss'

const ExerciseBlock = (props: ExerciseBlockProps) => {
  const {
    children,
    name,
    timeMode = 'base',
    setIsModalActive,
    restTime,
    addSet,
    deleteExercise,
  } = props

  const [blockState, setBlockState] = useState<'confirmed' | 'unconfirmed'>('unconfirmed')

  const buttons =
    blockState === 'unconfirmed' ? (
      <>
        <DeleteButton ariaLabel="Delete exercise" onClick={deleteExercise} />
        <ConfirmButton onClick={() => setBlockState('confirmed')} />
      </>
    ) : (
      <EditButton onClick={() => setBlockState('unconfirmed')} />
    )

  const restRow = () => {
    if (timeMode === 'base') {
      return blockState === 'unconfirmed' ? (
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
      <div
        className={`${styles.restRow}`}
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
        <span className={styles.restLabel}>Rest per set</span>
        <span className={`${styles.restBadge} ${styles.restBadgeActive}`} aria-hidden="true">
          Custom
        </span>
      </div>
    )
  }

  return (
    <section className={styles.exercise} aria-label={name}>
      <div className={styles.exerciseHeader}>
        <h2 className={styles.exerciseName}>{name}</h2>
        {buttons}
      </div>

      {restRow()}

      <div className={styles.sets}>
        {children}

        {blockState === 'unconfirmed' ? (
          <SecondButton text="Add Set" onClick={addSet}>
            <PlusSvg width={16} height={16} />
          </SecondButton>
        ) : null}
      </div>
    </section>
  )
}

export default ExerciseBlock
