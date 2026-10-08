'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useState, useRef } from 'react'
import { useForm, Controller } from 'react-hook-form'

import PlusSvg from '@/shared/ui/plusSvg'
import { ExerciseAddModal, ExerciseBlock } from '@/entities/exercise'
import SetInput from '@/entities/set'
import type { Exercise } from '@/entities/exercise/model/types.ts'

import styles from './WorkoutCreate.module.scss'

const WorkoutCreate = () => {
  const [exercises, setExercises] = useState<[] | Exercise[]>([])

  const renderExercises = () => {
    return exercises.map(({ name, timeMode }, index) => (
      <ExerciseBlock name={name} timeMode={timeMode} key={index}>
        <SetInput timeMode={timeMode} key={`input${index}`} />
      </ExerciseBlock>
    ))
  }

  return (
    <>
      <div className={styles.exercises}>{renderExercises()}</div>

      <ExerciseAddModal 
        setExercise={(exercise) => setExercises([...exercises, exercise])} 
      />
    </>
  )
}

export default WorkoutCreate
