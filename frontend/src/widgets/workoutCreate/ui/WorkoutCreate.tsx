'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useState, useRef } from 'react'
import { useForm, Controller } from 'react-hook-form'

import PlusSvg from '@/shared/ui/plusSvg'
import ExerciseBlock from '@/widgets/exerciseBlock'

import { ExerciseAddModalSchema, type ExerciseAddModal } from '../model/ExerciseAddModalSchema'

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

  const addExerciseModal = (
  )

  return (
    <>
        <div className={styles.exercises}>{renderExercises()}</div>

    </>
  )
}

export default WorkoutCreate
