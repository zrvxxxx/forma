'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { useRef } from 'react'
import { useForm, Controller } from 'react-hook-form'

import { ErrorMessage, PrimaryButton, SwitchButton, LinkButton, CrossIcon } from '@/shared/ui'

import {
  createExerciseAddModalSchema,
  type ExerciseAddModal as ExerciseAddModalType,
} from '../../model/ExerciseAddModalSchema'
import useExercisesQuery from '../../model/useExercisesQuery'

import styles from './ExerciseAddModal.module.scss'

const ExerciseAddModal = ({
  setExercise,
  onClose,
}: {
  setExercise: (exercise: { name: string; slug: string; timeMode: 'base' | 'custom' }) => void
  onClose: () => void
}) => {
  const t = useTranslations('entities.exercise')
  const { data } = useExercisesQuery()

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
    resolver: zodResolver(createExerciseAddModalSchema(t)),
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
      const slug = getValues().name
      const exerciseName = data?.find((exercise) => exercise.slug === slug)?.name ?? slug

      setExercise({
        slug,
        name: exerciseName,
        timeMode: getValues().timeMode,
      })
      onClose?.()
      resetField('name')
      isSubmittedRef.current = false
    }
  }

  const nameError = errors.name?.message

  const render = [...new Set(data?.map(d => ({ slug: d.slug, name: d.name })))]
  console.log(render)

  return (
    <div
      className={styles.modalOverlay}
      role="presentation"
      ref={overlayRef}
      onClick={(e) => {
        if (e.target === overlayRef.current) {
          onClose()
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
            {t('newExercise')}
          </h3>
          <LinkButton onClick={onClose} width="40px" height="40px" ariaLabel={t('close')}>
            <CrossIcon />
          </LinkButton>
        </div>

        <div className={styles.field}>
          <label className={styles.fieldLabel} htmlFor="exercise-name">
            {t('exerciseName')}
          </label>
          <select {...register('name')} className={styles.select}>
            <option value="" disabled>
              {t('selectExercise')}
            </option>
            {render?.map((exercise: { slug: string; name: string }) => (
              <option key={exercise.slug} value={exercise.slug}>
                {exercise.name}
              </option>
            ))}
          </select>
          {nameError && isSubmittedRef.current ? (
            <ErrorMessage id="exercise-name-error" errorMessage={errors.name?.message} />
          ) : null}
        </div>

        <div className={styles.toggleRow}>
          <span className={styles.toggleLabel}>{t('customRestAfterEachSet')}</span>
          <Controller
            name="timeMode"
            control={control}
            render={({ field: { onChange, ref } }) => (
              <SwitchButton
                isActive={getValues().timeMode === 'custom'}
                ref={ref}
                ariaLabel={t('customRestAfterEachSet')}
                onClick={() => onChange(getValues().timeMode === 'base' ? 'custom' : 'base')}
              />
            )}
          />
        </div>

        <div className={styles.modalActions}>
          <PrimaryButton text={t('addExercise')} padding="10px 16px" onClick={addExercise} />
        </div>
      </div>
    </div>
  )
}

export default ExerciseAddModal
