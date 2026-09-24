'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRef, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'

import CreateExerciseBlock from '@/features/createExerciseBlock'
import EditButton from '@/shared/ui/editButton'
import ErrorIcon from '@/shared/ui/errorIcon'
import PlusSvg from '@/shared/ui/plusSvg'

import { ExerciseAddModalSchema, type ExerciseAddModal } from '../model/ExerciseAddModalSchema'

import styles from './WorkoutCreate.module.scss'

const WorkoutCreate = () => {
  const [exercise, setExercise] = useState<[] | ExerciseAddModal[]>([])

  const [isModalActive, setIsModalActive] = useState(false)

  const overlayRef = useRef(null)

  const {
    register,
    resetField,
    getValues,
    control,
    formState: { isValid }
  } = useForm<ExerciseAddModal>({
    resolver: zodResolver(ExerciseAddModalSchema),
    defaultValues: {
      exercise: '',
      timeMode: 'base'
    }
  })

  const addExercise = () => {
    if (isValid) {
      setExercise([...exercise, {
        exercise: getValues().exercise,
        timeMode: getValues().timeMode,
      }])
      setIsModalActive(false)
      resetField('exercise')
    }
  }
  
  const renderExercises = () => {
    return exercise.map(({ exercise, timeMode }) => (
      <CreateExerciseBlock title={exercise} timeMode={timeMode} />
    ))
  }

  const addExerciseModal = (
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
            {...register('exercise')}
            id="exercise-name"
            className={styles.input}
            type="text"
            placeholder="e.g. Pull Ups"
          />
        </div>

        <div className={styles.toggleRow}>
          <span className={styles.toggleLabel}>Custom rest after each set</span>
          <Controller
            name='timeMode'
            control={control}
            render={({ field: { onChange, ref }}) => (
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
          <button
            type="button"
            className={styles.buttonPrimary}
            onClick={addExercise}
          >
            Add exercise
          </button>
        </div>
      </div>
    </div>
  )
  
  return (
    <>
      <div className={styles.exercises}>
        {renderExercises()}

        <section className={styles.exercise} aria-label="Bench Press">
          <div className={styles.exerciseHeader}>
            <h2 className={styles.exerciseName}>Bench Press</h2>
            <button
              type="button"
              className={styles.completeButton}
              aria-label="Complete exercise"
            >
              <svg
                viewBox="0 0 24 24"
                width={16}
                height={16}
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>

          <button type="button" className={styles.restRow}>
            <svg
              viewBox="0 0 24 24"
              width={15}
              height={15}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            <span className={styles.restLabel}>Rest per set</span>
            <span className={`${styles.badge} ${styles.badgeActive}`} aria-hidden="true">
              Custom
            </span>
            <span className={styles.restCaret} aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width={15}
                height={15}
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </button>

          <div className={styles.sets}>
            <div className={styles.setWrap}>
              <div className={styles.set}>
                <span className={styles.setText}>
                  <span className={styles.setNum}>10</span>
                  <span className={styles.setLabel}>repetitions</span>
                  <span className={styles.setDot} aria-hidden="true">
                    ·
                  </span>
                  <span className={styles.setNum}>80</span>
                  <span className={styles.setLabel}>kg</span>
                </span>

                <EditButton />
              </div>
              <span className={styles.setRest}>
                <svg
                  viewBox="0 0 24 24"
                  width={12}
                  height={12}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                03:00
              </span>
            </div>

            <div className={styles.setWrap}>
              <div className={`${styles.set} ${styles.setError}`}>
                <input
                  className={styles.setInputInline}
                  type="text"
                  defaultValue="10!abc"
                  aria-invalid="true"
                  aria-label="Invalid set value"
                />
                
                <ErrorIcon />
              </div>
            </div>

            <div className={styles.setWrap}>
              <div className={styles.set}>
                <span className={styles.setText}>
                  <span className={styles.setNum}>8</span>
                  <span className={styles.setLabel}>repetitions</span>
                </span>
                <EditButton />
              </div>
              <span className={styles.setRest}>
                <svg
                  viewBox="0 0 24 24"
                  width={12}
                  height={12}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                01:00
              </span>
            </div>

            <input
              className={`${styles.set} ${styles.setInput}`}
              type="text"
              placeholder="reps!weight"
              aria-label="New set, repetitions and weight"
            />
          </div>
        </section>
      </div>

      <button
        type="button"
        className={styles.addExercise}
        onClick={() => setIsModalActive(true)}
      >
        <PlusSvg width={16} height={16} />
        
        <span>Add Exercise</span>
      </button>

      {isModalActive ? addExerciseModal : null}
    </>
  )
}

export default WorkoutCreate