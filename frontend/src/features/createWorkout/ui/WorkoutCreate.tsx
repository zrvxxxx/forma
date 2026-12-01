'use client'

import { useTranslations } from 'next-intl'
import { useCallback, useState } from 'react'

import { ExerciseAddModal, ExerciseBlock } from '@/entities/exercise'
import RestTimeAddModal from '@/entities/rest'
import type { Set } from '@/entities/set/model/types'
import type { Workout } from '@/entities/workout/model/types'
import { PlusSvg, SecondButton, Empty } from '@/shared/ui'

import useWorkoutControls from '../model/useWorkoutControls'
import useWorkoutCreate from '../model/useWorkoutCreate'

import SetsList from './parts/SetsList'
import WorkoutControls from './parts/WorkoutControls'
import WorkoutCreateButton from './parts/WorkoutCreateButton'
import WorkoutDate from './parts/WorkoutDate'
import WorkoutName from './parts/WorkoutName'
import WorkoutNotes from './parts/WorkoutNotes'
import styles from './WorkoutCreate.module.scss'

const WorkoutCreate = () => {
  const t = useTranslations('features.createWorkout')

  const [workout, setWorkout] = useState<Workout>({
    name: null,
    date: null,
    review: null,
    nextNote: null,
    exercises: [],
  })
  console.log(workout)

  const [isRestTimeModalActive, setIsRestTimeModalActive] = useState<
    false | { time: string; setIndex?: number; exerciseIndex: number }
  >(false)

  const [isExerciseAddModalActive, setIsExerciseAddModalActive] = useState(false)

  const {
    addSet,
    addSetValues,
    deleteSet,
    setExercise,
    setExerciseConfirmed,
    deleteExercise,
    setTime,
    setDate,
    setName
  } = useWorkoutCreate(setWorkout)

  const { controls, getControls } = useWorkoutControls()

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

      {getControls('workoutName')?.isActive ? <WorkoutName setName={setName} /> : null}

      {getControls('workoutDate')?.isActive ? <WorkoutDate setDate={setDate} /> : null}

      {workout.exercises.length === 0 ? <Empty text={t('emptyExercise')} /> : null}

      <div className={styles.exercises}>{renderExercises()}</div>

      <WorkoutNotes
        isNextWorkoutActive={getControls('nextWorkout')?.isActive as boolean}
        isWorkoutReviewActive={getControls('review')?.isActive as boolean}
        setWorkout={setWorkout}
      />

      <SecondButton text={t('addExercise')} onClick={() => setIsExerciseAddModalActive(true)}>
        <PlusSvg width={16} height={16} />
      </SecondButton>

      <WorkoutCreateButton workout={workout} getControls={getControls} controls={controls} />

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
