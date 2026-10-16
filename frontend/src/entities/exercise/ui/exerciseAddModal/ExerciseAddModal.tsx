'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useState, useRef } from 'react'
import { useForm, Controller } from 'react-hook-form'

import { Input, ErrorMessage, PrimaryButton, PlusSvg, SecondButton } from '@/shared/ui'

import {
  ExerciseAddModalSchema,
  type ExerciseAddModal as ExerciseAddModalType,
} from '../../model/ExerciseAddModalSchema'

import styles from './ExerciseAddModal.module.scss'

const ExerciseAddModal = ({
  setExercise,
}: {
  setExercise: (exercise: { name: string; timeMode: 'base' | 'custom' }) => void
}) => {
  const [isModalActive, setIsModalActive] = useState(false)

  const overlayRef = useRef(null)

  const isSubmittedRef = useRef(false)

  const {
    register,
    resetField,
    getValues,
    control,
    trigger,
    formState: { errors },
  } = useForm<ExerciseAddModalType>({
    mode: 'onTouched',
    resolver: zodResolver(ExerciseAddModalSchema),
    defaultValues: {
      name: '',
      timeMode: 'base',
    },
  })

  const addExercise = async () => {
    if (!isSubmittedRef.current) {
      isSubmittedRef.current = true
    }

    const isValid = await trigger('name')

    if (isValid) {
      setExercise({
        name: getValues().name,
        timeMode: getValues().timeMode,
      })
      setIsModalActive(false)
      resetField('name')
      isSubmittedRef.current = false
    }
  }

  const nameError = errors.name?.message

  const modal = (
    <div
      className={styles.modalOverlay}
      role="presentation"
      ref={overlayRef}
      onClick={(e) => {
        if (e.target === overlayRef.current) {
          setIsModalActive(false)
        }
      }}
    >
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-exercise-title"
      >
        <div className={styles.modalHeader}>
          <h3 id="new-exercise-title" className={styles.modalTitle}>
            New Exercise
          </h3>
          <button
            type="button"
            className={styles.iconButton}
            aria-label="Close"
            onClick={() => setIsModalActive(false)}
          >
            <svg
              viewBox="0 0 24 24"
              width={18}
              height={18}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className={styles.field}>
          <label className={styles.fieldLabel} htmlFor="exercise-name">
            Exercise name
          </label>
          <Input<ExerciseAddModalType>
            id="exercise-name"
            type="text"
            placeholder="e.g. Pull Ups"
            register={register}
            name="name"
          />
          {nameError && isSubmittedRef.current ? (
            <ErrorMessage id="exercise-name-error" errorMessage={errors.name?.message} />
          ) : null}
        </div>

        <div className={styles.toggleRow}>
          <span className={styles.toggleLabel}>Custom rest after each set</span>
          <Controller
            name="timeMode"
            control={control}
            render={({ field: { onChange, ref } }) => (
              <button
                type="button"
                role="switch"
                ref={ref}
                className={`${styles.switch} ${getValues().timeMode === 'custom' ? styles.switchOn : ''}`}
                aria-label="Custom rest after each set"
                onClick={() => onChange(getValues().timeMode === 'base' ? 'custom' : 'base')}
              >
                <span className={styles.switchTrack}>
                  <span className={styles.switchThumb} />
                </span>
              </button>
            )}
          />
        </div>

        <div className={styles.modalActions}>
          <PrimaryButton text="Add exercise" padding="10px 16px" onClick={addExercise} />
        </div>
      </div>
    </div>
  )

  return (
    <>
      <SecondButton text="Add exercise" onClick={() => setIsModalActive(true)}>
        <PlusSvg width={16} height={16} />
      </SecondButton>

      {isModalActive ? modal : null}
    </>
  )
}

export default ExerciseAddModal
