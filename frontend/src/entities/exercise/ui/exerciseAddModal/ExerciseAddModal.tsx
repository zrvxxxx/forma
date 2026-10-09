'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useState, useRef } from 'react'
import { useForm, Controller } from 'react-hook-form'

import PlusSvg from '@/shared/ui/plusSvg'

import {
  ExerciseAddModalSchema,
  type ExerciseAddModalType,
} from '../../model/ExerciseAddModalSchema'
import type { Exercise } from '../../model/types'

import styles from './ExerciseAddModal.module.scss'

const ExerciseAddModal = ({ setExercise }: { setExercise: (exercise: Exercise) => void }) => {
  const [isModalActive, setIsModalActive] = useState(false)

  const overlayRef = useRef(null)

  const {
    register,
    resetField,
    getValues,
    control,
    formState: { isValid },
  } = useForm<ExerciseAddModalType>({
    resolver: zodResolver(ExerciseAddModalSchema),
    defaultValues: {
      name: '',
      timeMode: 'base',
    },
  })

  const addExercise = async () => {
    if (isValid) {
      setExercise(
        {
          name: getValues().name,
          timeMode: getValues().timeMode,
        },
        getValues().timeMode,
      )
      setIsModalActive(false)
      resetField('name')
    }
  }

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
          <input
            {...register('name')}
            id="exercise-name"
            className={styles.input}
            type="text"
            placeholder="e.g. Pull Ups"
          />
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
          <button type="button" className={styles.buttonGhost}>
            Cancel
          </button>
          <button type="button" className={styles.buttonPrimary} onClick={addExercise}>
            Add exercise
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <>
      <button type="button" className={styles.addExercise} onClick={() => setIsModalActive(true)}>
        <PlusSvg width={16} height={16} />

        <span>Add Exercise</span>
      </button>

      {isModalActive ? modal : null}
    </>
  )
}

export default ExerciseAddModal
