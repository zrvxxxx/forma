'use client'

import { useState } from 'react'

import { ExerciseAddModal, ExerciseBlock } from '@/entities/exercise'
import type { Exercise } from '@/entities/exercise/model/types.ts'
import RestTimeAddModal from '@/entities/rest'
import SetInput from '@/entities/set'

import styles from './WorkoutCreate.module.scss'

const WorkoutCreate = () => {
  const [exercises, setExercises] = useState<[] | Exercise[]>([])

  const [isRestTimeModalActive, setIsRestTimeModalActive] = useState<
    boolean | { time: string; index: number }
  >(false)

  const renderExercises = () => {
    return exercises.map(({ name, timeMode, restTime = '01:00' }, index) => (
      <ExerciseBlock
        name={name}
        timeMode={timeMode}
        restTime={restTime}
        key={index}
        setIsModalActive={() =>
          setIsRestTimeModalActive({
            time: restTime,
            index,
          })
        }
      >
        <SetInput timeMode={timeMode} key={`input${index}`} />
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
            setExercises((prevExercises) =>
              prevExercises.map((exercise, index) => {
                if (index === isRestTimeModalActive.index) {
                  return { ...exercise, restTime: time }
                }
                return exercise
              }),
            )
          }}
        />
      ) : null}

      <ExerciseAddModal
        setExercise={(exercise) => setExercises([...exercises, { ...exercise, restTime: '03:00' }])}
      />
    </>
  )
}

export default WorkoutCreate
