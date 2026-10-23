'use client'

import { useState } from 'react'

import { ExerciseAddModal, ExerciseBlock } from '@/entities/exercise'
import RestTimeAddModal from '@/entities/rest'
import SetInput from '@/entities/set'
import type { Set } from '@/entities/set/model/types'
import type { Workout } from '@/entities/workout/model/types'
import { ConfirmButton, PrimaryButton } from '@/shared/ui'

import useWorkoutControls from '../model/useWorkoutControls'
import useWorkoutCreate from '../model/useWorkoutCreate'

import WorkoutControls from './parts/WorkoutControls'
import WorkoutNotes from './parts/WorkoutNotes'
import styles from './WorkoutCreate.module.scss'

const WorkoutCreate = () => {
  const [workout, setWorkout] = useState<Workout>({
    date: '',
    review: '',
    nextNote: '',
    exercises: [],
  })

  const [isRestTimeModalActive, setIsRestTimeModalActive] = useState<
    false | { time: string; setIndex?: number; exerciseIndex: number }
  >(false)

  const { addSet, addSetValues, deleteSet, setExercise, deleteExercise, setTime } =
    useWorkoutCreate(setWorkout)

  const { controls } = useWorkoutControls()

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
    return workout.exercises?.map(({ name, timeMode, restTime = '01:00', sets, id }, index) => (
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
      <WorkoutControls controls={controls} />

<fieldset className={styles.root}>
      <legend className={styles.label}>{'kasf'}</legend>

      <div className={styles.fields}>
        <label className={`${styles.field} ${styles.fieldDay}`}>
          <span className="visually-hidden">Day</span>
          <input
            className={styles.input}
            type="text"
            inputMode="numeric"
            placeholder="DD"
            maxLength={2}
          />
        </label>

        <span className={styles.divider} aria-hidden="true">
          /
        </span>

        <label className={`${styles.field} ${styles.fieldMonth}`}>
          <span className="visually-hidden">Month</span>
          <input
            className={styles.input}
            type="text"
            inputMode="numeric"
            placeholder="MM"
            maxLength={2}
          />
        </label>

        <span className={styles.divider} aria-hidden="true">
          /
        </span>

        <label className={`${styles.field} ${styles.fieldYear}`}>
          <span className="visually-hidden">Year</span>
          <input
            className={styles.input}
            type="text"
            inputMode="numeric"
            placeholder="YYYY"
            maxLength={4}
          />
        </label>

        <div className={styles.confirm}>
          <ConfirmButton onClick={() => {}} />
        </div>
      </div>
    </fieldset>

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

      <WorkoutNotes
        isNextWorkoutActive={controls[1].isActive}
        isWorkoutReviewActive={controls[2].isActive}
        setWorkout={setWorkout}
      />

      <ExerciseAddModal setExercise={(exercise) => setExercise(exercise)} />

      <PrimaryButton text="Create workout" width="100%" onClick={() => {}} />
    </>
  )
}

export default WorkoutCreate
