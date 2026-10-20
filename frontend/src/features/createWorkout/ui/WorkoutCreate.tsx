'use client'

import { useState } from 'react'

import { ExerciseAddModal, ExerciseBlock } from '@/entities/exercise'
import type { Exercise } from '@/entities/exercise/model/types'
import RestTimeAddModal from '@/entities/rest'
import SetInput from '@/entities/set'
import type { Set } from '@/entities/set/model/types'
import { PrimaryButton } from '@/shared/ui'

import useWorkoutCreate from '../model/useWorkoutCreate'

import styles from './WorkoutCreate.module.scss'

const WorkoutCreate = () => {
  const [exercises, setExercises] = useState<[] | Exercise[]>([])

  const [isRestTimeModalActive, setIsRestTimeModalActive] = useState<
    false | { time: string; setIndex?: number; exerciseIndex: number }
  >(false)

  const { addSet, addSetValues, deleteSet, setExercise, deleteExercise, setTime } =
    useWorkoutCreate(setExercises)

  const renderSets = (sets: Set[], exerciseIndex: number) => {
    return sets.map(({ restTime, id }, index) => (
      <SetInput
        restTime={restTime}
        timeMode={restTime ? 'custom' : 'base'}
        key={id}
        setIsModalActive={() =>
          setIsRestTimeModalActive({
            time: restTime ?? '',
            exerciseIndex,
            setIndex: index,
          })
        }
        addSetValues={(repetitions, weight) =>
          addSetValues(repetitions, weight, index, exerciseIndex)
        }
        deleteSet={() => deleteSet(index, exerciseIndex)}
      />
    ))
  }

  const renderExercises = () => {
    return exercises.map(({ name, timeMode, restTime = '01:00', sets, id }, index) => (
      <ExerciseBlock
        name={name}
        timeMode={timeMode}
        restTime={restTime}
        key={id}
        addSet={() => addSet(index)}
        setIsModalActive={() =>
          setIsRestTimeModalActive({
            time: restTime,
            exerciseIndex: index,
          })
        }
        deleteExercise={() => deleteExercise(index)}
      >
        {renderSets(sets, index)}
      </ExerciseBlock>
    ))
  }

  return (
    <>
      <div className={styles.workoutControls}>
        {['Set workout date', 'Mark for next workout', 'Review workout'].map((label) => (
          <div className={styles.toggleRow} key={label}>
            <span className={styles.toggleLabel}>{label}</span>
            <button
              type="button"
              role="switch"
              aria-checked="false"
              aria-label={label}
              className={styles.switch}
            >
              <span className={styles.switchTrack}>
                <span className={styles.switchThumb} />
              </span>
            </button>
          </div>
        ))}
      </div>

      <div className={styles.exercises}>{renderExercises()}</div>

      {isRestTimeModalActive ? (
        <RestTimeAddModal
          setIsModalActive={setIsRestTimeModalActive}
          initialTime={isRestTimeModalActive.time}
          setTime={(time) =>
            setTime(time, isRestTimeModalActive.setIndex, isRestTimeModalActive.exerciseIndex)
          }
        />
      ) : null}

      <ExerciseAddModal setExercise={(exercise) => setExercise(exercise)} />

      <PrimaryButton text="Create workout" width="100%" onClick={() => {}} />
    </>
  )
}

export default WorkoutCreate
