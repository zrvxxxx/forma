'use client'

import { useState } from 'react'

import { ExerciseAddModal, ExerciseBlock } from '@/entities/exercise'
import RestTimeAddModal from '@/entities/rest'
import SetInput from '@/entities/set'
import type { Set } from '@/entities/set/model/types'
import type { Workout } from '@/entities/workout/model/types'
import { PlusSvg, PrimaryButton, SecondButton } from '@/shared/ui'

import useWorkoutControls from '../model/useWorkoutControls'
import useWorkoutCreate from '../model/useWorkoutCreate'

import WorkoutControls from './parts/WorkoutControls'
import WorkoutDate from './parts/WorkoutDate'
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

  const [isExerciseAddModalActive, setIsExerciseAddModalActive] = useState(false)

  const { addSet, addSetValues, deleteSet, setExercise, deleteExercise, setTime, setDate } =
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

      <WorkoutDate isActive={controls[0].isActive} setDate={(date) => setDate(date)} />

      <div className={styles.exercises}>{renderExercises()}</div>

      <WorkoutNotes
        isNextWorkoutActive={controls[1].isActive}
        isWorkoutReviewActive={controls[2].isActive}
        setWorkout={setWorkout}
      />

      <SecondButton text="Add exercise" onClick={() => setIsExerciseAddModalActive(true)}>
        <PlusSvg width={16} height={16} />
      </SecondButton>

      <PrimaryButton text="Create workout" width="100%" onClick={() => {}} />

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
          setExercise={(exercise) => setExercise(exercise)}
        />
      ) : null}
    </>
  )
}

export default WorkoutCreate
