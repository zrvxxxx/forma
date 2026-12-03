'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'

import { LinkButton, ErrorIcon, ConfirmIcon, EditIcon, ErrorMessage } from '@/shared/ui'

import { createWorkoutNameSchema } from '../../model/WorkoutNameSchema'

import styles from './WorkoutName.module.scss'

const WorkoutName = ({ setName }: { setName: (name: string | null) => void }) => {
  const t = useTranslations('features.createWorkout')

  const [state, setState] = useState(false)

  const isSubmittedRef = useRef(false)

  const {
    register,
    getValues,
    trigger,
    formState: { errors },
  } = useForm({
    mode: 'onTouched',
    resolver: zodResolver(createWorkoutNameSchema(t)),
    defaultValues: {
      name: '',
    },
  })

  const onClick = async () => {
    if (!isSubmittedRef.current) {
      isSubmittedRef.current = true
    }

    const isValid = await trigger()

    if (isValid) {
      setName(getValues().name)
      setState(true)
    }
  }

  const error = isSubmittedRef.current ? errors.name?.message : undefined

  const controls = !error ? (
    <LinkButton onClick={onClick}>
      <ConfirmIcon />
    </LinkButton>
  ) : (
    <ErrorIcon />
  )

  return state ? (
    <fieldset className={styles.root}>
      <div className={styles.fields}>
        <span className={styles.value}>{getValues().name}</span>
        <div className={styles.confirm}>
          <LinkButton
            onClick={() => {
              setName(null)
              setState(false)
            }}
          >
            <EditIcon />
          </LinkButton>
        </div>
      </div>
    </fieldset>
  ) : (
    <fieldset className={styles.root}>
      <div className={styles.fields}>
        <input
          {...register('name')}
          className={`${styles.input} ${error ? styles.inputError : ''}`}
          type="text"
          placeholder={t('workoutName')}
        />
        <div className={styles.confirm}>{controls}</div>
      </div>

      <ErrorMessage errorMessage={error} id="workout-name-error" />
    </fieldset>
  )
}

export default WorkoutName
