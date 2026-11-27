'use client'

import { useTranslations } from 'next-intl'
import { memo, useState } from 'react'

import { SecondButton, PlusSvg } from '@/shared/ui'

import type { ExerciseBlockProps } from '../../model/types'

import styles from './ExerciseBlock.module.scss'
import Button from './parts/Button'
import RestRow from './parts/RestRow'

const ExerciseBlock = (props: ExerciseBlockProps) => {
  const {
    index,
    sets,
    renderSets,
    name,
    timeMode = 'base',
    setIsModalActive,
    restTime,
    addSet,
    setExerciseConfirmed,
    deleteExercise,
  } = props

  const t = useTranslations('common')

  const [blockState, setBlockState] = useState<'confirmed' | 'unconfirmed'>('unconfirmed')

  return (
    <section className={styles.exercise} aria-label={name}>
      <div className={styles.exerciseHeader}>
        <h2 className={styles.exerciseName}>{name}</h2>
        <Button
          blockState={blockState}
          setBlockState={setBlockState}
          setExerciseConfirmed={(confirmed) => setExerciseConfirmed(confirmed, index)}
          deleteExercise={() => deleteExercise(index)}
        />
      </div>

      <RestRow
        state={blockState}
        restTime={restTime}
        timeMode={timeMode}
        onClick={() =>
          setIsModalActive({
            time: restTime,
            exerciseIndex: index,
          })
        }
      />

      <div className={styles.sets}>
        {renderSets(sets, index)}

        {blockState === 'unconfirmed' ? (
          <SecondButton text={t('addSet')} onClick={() => addSet(index)}>
            <PlusSvg width={16} height={16} />
          </SecondButton>
        ) : null}
      </div>
    </section>
  )
}

export default memo(ExerciseBlock)
