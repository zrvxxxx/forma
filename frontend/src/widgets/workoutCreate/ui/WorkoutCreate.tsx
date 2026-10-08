'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useState, useRef } from 'react'
import { useForm, Controller } from 'react-hook-form'

import PlusSvg from '@/shared/ui/plusSvg'
import { ExerciseAddModal } from '@/entities/exercise'

import styles from './WorkoutCreate.module.scss'

const WorkoutCreate = () => {
  const [exercise, setExercise] = useState<[] | ExerciseAddModal[]>([])

  const addExercise = () => {
    if (isValid) {
      setExercise([
        ...exercise,
        {
          exercise: getValues().exercise,
          timeMode: getValues().timeMode,
        },
      ])
      setIsModalActive(false)
      resetField('exercise')
    }
  }

  const renderExercises = () => {
    return exercise.map(({ exercise, timeMode }) => (
      <ExerciseBlock title={exercise} timeMode={timeMode} />
    ))
  }

  return (
    <>
      <div className={styles.exercises}>{renderExercises()}</div>

      <ExerciseAddModal />
    </>
  )
}

export default WorkoutCreate
