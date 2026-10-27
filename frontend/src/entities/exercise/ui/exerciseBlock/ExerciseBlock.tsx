'use client'

import { useState } from 'react'

import {
  SecondButton,
  LinkButton,
  DeleteButton,
  PlusSvg,
  ConfirmIcon,
  EditIcon,
} from '@/shared/ui'

import type { ExerciseBlockProps } from '../../model/types'

import styles from './ExerciseBlock.module.scss'
import RestRow from './parts/RestRow'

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
        <LinkButton onClick={() => setBlockState('confirmed')}>
          <ConfirmIcon />
        </LinkButton>
      </>
    ) : (
      <LinkButton onClick={() => setBlockState('unconfirmed')}>
        <EditIcon />
      </LinkButton>
    )

  return (
    <section className={styles.exercise} aria-label={name}>
      <div className={styles.exerciseHeader}>
        <h2 className={styles.exerciseName}>{name}</h2>
        {buttons}
      </div>

      <RestRow
        state={blockState}
        restTime={restTime}
        timeMode={timeMode}
        onClick={setIsModalActive}
      />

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
