'use client'

import { useState } from 'react'

import { ExerciseAddModal, ExerciseBlock } from '@/entities/exercise'
import type { Exercise } from '@/entities/exercise/model/types'
import RestTimeAddModal from '@/entities/rest'
import SetInput from '@/entities/set'
import type { Set } from '@/entities/set/model/types'

import styles from './WorkoutCreate.module.scss'

const WorkoutCreate = () => {
  const [exercises, setExercises] = useState<[] | Exercise[]>([])

  const [isRestTimeModalActive, setIsRestTimeModalActive] = useState<
    false | { time: string; index: number; exerciseIndex?: number }
  >(false)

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
          setExercises((prevExercises) =>
            prevExercises.map((exercise, i) => {
              if (i === exerciseIndex) {
                return {
                  ...exercise,
                  sets: exercise.sets.map((set, setIndex) => {
                    if (index === setIndex) {
                      return exercise.timeMode === 'base'
                        ? {
                            id: set.id,
                            repetitions,
                            weight,
                          }
                        : {
                            ...set,
                            repetitions,
                            weight,
                          }
                    } else {
                      return set
                    }
                  }),
                }
              } else {
                return exercise
              }
            }),
          )
        }
        deleteSet={() =>
          setExercises((prevExercises) =>
            prevExercises.map((exercise, i) => {
              if (i !== exerciseIndex) {
                return exercise
              }

              return {
                ...exercise,
                sets: exercise.sets.filter((_, setIndex) => setIndex !== index),
              }
            }),
          )
        }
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
        addSet={() =>
          setExercises((prevExercises) =>
            prevExercises.map((exercise, i) => {
              if (index === i) {
                return exercise.timeMode === 'base'
                  ? {
                      ...exercise,
                      sets: [
                        ...exercise.sets,
                        { id: crypto.randomUUID(), repetitions: null, weight: null },
                      ],
                    }
                  : {
                      ...exercise,
                      sets: [
                        ...exercise.sets,
                        {
                          id: crypto.randomUUID(),
                          repetitions: null,
                          weight: null,
                          restTime: '03:00',
                        },
                      ],
                    }
              } else {
                return { ...exercise }
              }
            }),
          )
        }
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

      <ExerciseAddModal
        setExercise={(exercise) => {
          if (exercise.timeMode === 'base') {
            setExercises([
              ...exercises,
              {
                ...exercise,
                id: crypto.randomUUID(),
                restTime: '03:00',
                sets: [{ id: crypto.randomUUID(), repetitions: null, weight: null }],
              },
            ])
          } else {
            setExercises([
              ...exercises,
              {
                ...exercise,
                id: crypto.randomUUID(),
                sets: [
                  { id: crypto.randomUUID(), repetitions: null, weight: null, restTime: '03:00' },
                ],
              },
            ])
          }
        }}
      />

      <button type="button" className={styles.createWorkout}>
        <span className={styles.createWorkoutLabel}>Create workout</span>
      </button>
    </>
  )
}

export default WorkoutCreate
