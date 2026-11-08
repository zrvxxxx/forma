'use client'

import { useCallback, useRef, useState } from 'react'

import { ExerciseAddModal, ExerciseBlock } from '@/entities/exercise'
import RestTimeAddModal from '@/entities/rest'
import type { Set } from '@/entities/set/model/types'
import type { Workout } from '@/entities/workout/model/types'
import { ErrorMessage, PlusSvg, PrimaryButton, SecondButton } from '@/shared/ui'

import useCreateWorkout from '../model/useCreateWorkout'
import useWorkoutControls from '../model/useWorkoutControls'
import useWorkoutCreate from '../model/useWorkoutCreate'

import SetsList from './parts/SetsList'
import WorkoutControls from './parts/WorkoutControls'
import WorkoutDate from './parts/WorkoutDate'
import WorkoutNotes from './parts/WorkoutNotes'
import styles from './WorkoutCreate.module.scss'

const WorkoutCreate = () => {
  const [workout, setWorkout] = useState<Workout>({
    date: null,
    review: null,
    nextNote: null,
    exercises: [],
  })

  const [isRestTimeModalActive, setIsRestTimeModalActive] = useState<
    false | { time: string; setIndex?: number; exerciseIndex: number }
  >(false)

  const [isExerciseAddModalActive, setIsExerciseAddModalActive] = useState(false)

  const isButtonClicked = useRef(false)

  const {
    addSet,
    addSetValues,
    deleteSet,
    setExercise,
    setExerciseConfirmed,
    deleteExercise,
    setTime,
    setDate,
  } = useWorkoutCreate(setWorkout)

  const { controls } = useWorkoutControls()

  const { onClick, check } = useCreateWorkout(workout, controls)

  const renderSets = useCallback(
    (sets: Set[], exerciseIndex: number) => (
      <SetsList
        sets={sets}
        exerciseIndex={exerciseIndex}
        addSetValues={addSetValues}
        setIsModalActive={setIsRestTimeModalActive}
        deleteSet={deleteSet}
      />
    ),
    [addSetValues, setIsRestTimeModalActive, deleteSet],
  )

  const renderExercises = () => {
    return workout.exercises?.map(({ name, timeMode, restTime = '01:00', sets, id }, index) => (
      <ExerciseBlock
        index={index}
        sets={sets}
        name={name}
        timeMode={timeMode}
        restTime={restTime}
        key={id}
        addSet={addSet}
        setExerciseConfirmed={setExerciseConfirmed}
        setIsModalActive={setIsRestTimeModalActive}
        deleteExercise={deleteExercise}
        renderSets={renderSets}
      ></ExerciseBlock>
    ))
  }

  return (
    <>
      <WorkoutControls controls={controls} />

      <WorkoutDate isActive={controls[0].isActive} setDate={setDate} />

      <div className={styles.exercises}>{renderExercises()}</div>

      <WorkoutNotes
        isNextWorkoutActive={controls[1].isActive}
        isWorkoutReviewActive={controls[2].isActive}
        setWorkout={setWorkout}
      />

      <SecondButton text="Add exercise" onClick={() => setIsExerciseAddModalActive(true)}>
        <PlusSvg width={16} height={16} />
      </SecondButton>

      <ErrorMessage id='workout-create-error' errorMessage={isButtonClicked ? check : undefined} />
      <PrimaryButton 
        text="Create workout"
        width="100%"
        onClick={() => { 
          isButtonClicked.current = true
          onClick()
        }}
      />

      {isRestTimeModalActive ? (
        <RestTimeAddModal
          setIsModalActive={() => setIsRestTimeModalActive(false)}
          initialTime={isRestTimeModalActive.time}
          setTime={(time) =>
            setTime(time, isRestTimeModalActive.setIndex, isRestTimeModalActive.exerciseIndex)
          }
        />
      ) : null}

      {isExerciseAddModalActive ? (
        <ExerciseAddModal
          onClose={() => setIsExerciseAddModalActive(false)}
          setExercise={setExercise}
        />
      ) : null}
    </>
  )
}

export default WorkoutCreate
