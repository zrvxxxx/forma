'use client'

import { useState } from 'react'

import { ExerciseAddModal, ExerciseBlock } from '@/entities/exercise'
import type { Exercise } from '@/entities/exercise/model/types'
import RestTimeAddModal from '@/entities/rest'
import SetInput from '@/entities/set'
import type { Set } from '@/entities/set/model/types'

import useWorkoutCreate from '../model/useWorkoutCreate'

import styles from './WorkoutCreate.module.scss'

const WorkoutCreate = () => {
  const [exercises, setExercises] = useState<[] | Exercise[]>([])

  const [isRestTimeModalActive, setIsRestTimeModalActive] = useState<
    false | { time: string; index: number; exerciseIndex?: number }
  >(false)

  const { addSet, addSetValues, deleteSet, setExercise } = useWorkoutCreate(setExercises)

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
            index,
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
            index,
          })
        }
        deleteExercise={() =>
          setExercises((prevExercises) => prevExercises.filter((_, i) => i !== index))
        }
      >
        {renderSets(sets, index)}
      </ExerciseBlock>
    ))
  }

  return (
    <>
      <div className={styles.exercises}>{renderExercises()}</div>

      {isRestTimeModalActive ? (
        <RestTimeAddModal
          setIsModalActive={setIsRestTimeModalActive}
          initialTime={isRestTimeModalActive.time}
          setTime={(time) => {
            if (!isRestTimeModalActive.exerciseIndex) {
              setExercises((prevExercises) =>
                prevExercises.map((exercise, index) => {
                  if (index === isRestTimeModalActive.index) {
                    return { ...exercise, restTime: time }
                  }
                  return exercise
                }),
              )
            } else {
              setExercises((prevExercises) =>
                prevExercises.map((exercise, index) => {
                  const setIndex = isRestTimeModalActive.index

                  if (index === isRestTimeModalActive.exerciseIndex) {
                    return {
                      ...exercise,
                      sets: exercise.sets.map((set, i) => {
                        if (i === setIndex) {
                          return { ...set, restTime: time }
                        }

                        return set
                      }),
                    }
                  }
                  return exercise
                }),
              )
            }
          }}
        />
      ) : null}

      <ExerciseAddModal setExercise={(exercise) => setExercise(exercise)} />

      <button type="button" className={styles.createWorkout}>
        <span className={styles.createWorkoutLabel}>Create workout</span>
      </button>
    </>
  )
}

export default WorkoutCreate
