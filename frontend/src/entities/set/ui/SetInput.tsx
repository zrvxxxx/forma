import { zodResolver } from '@hookform/resolvers/zod'
import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'

import parser from '@/shared/lib/parser'
import { EditButton, ErrorIcon, ConfirmButton, DeleteButton } from '@/shared/ui'

import { SetInputSchema, type SetInput as SetInputType } from '../model/SetInputSchema'
import type { SetInputProps } from '../model/types'

import styles from './SetInput.module.scss'

const SetInput = (props: SetInputProps) => {
  const { timeMode = 'base', setIsModalActive, restTime, addSetValues, deleteSet } = props

  const [formState, setFormState] = useState<'input' | 'parsedBlock'>('input')

  const [isClickingButton, setIsClickingButton] = useState(false)

  const isSubmittedRef = useRef(false)

  const {
    register,
    trigger,
    setFocus,
    getValues,
    formState: { errors },
  } = useForm<SetInputType>({
    mode: 'onTouched',
    resolver: zodResolver(SetInputSchema),
    defaultValues: {
      input: '',
    },
  })

  const repetitions = parser(getValues().input).first
  const weight = parser(getValues().input).second

  const confirmSet = async () => {
    if (!isSubmittedRef.current) {
      isSubmittedRef.current = true
    }

    const isValid = await trigger('input')
    if (!isValid) {
      setFocus('input')
    } else {
      addSetValues(repetitions ? Number(repetitions) : null, weight ? Number(weight) : null)
      setFormState('parsedBlock')
    }

    setIsClickingButton(false)
  }

  const controlBlock = (
    <>
      <DeleteButton ariaLabel="Delete set" onClick={deleteSet} />
      {errors.input && !isClickingButton && isSubmittedRef.current ? (
        <ErrorIcon />
      ) : (
        <ConfirmButton onClick={confirmSet} onMouseDown={() => setIsClickingButton(true)} />
      )}
    </>
  )

  const restTimer =
    formState === 'input' ? (
      <button type="button" className={styles.setRestTimer} onClick={setIsModalActive}>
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
        {restTime}
      </button>
    ) : (
      <div className={styles.setRestTimer}>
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
        {restTime}
      </div>
    )

  const input = (
    <div className={styles.setBlock}>
      <div
        className={`${styles.set} ${errors.input && isSubmittedRef.current ? styles.setError : ''}`}
      >
        <input
          {...register('input')}
          className={styles.setInput}
          type="text"
          placeholder="reps!weight"
          aria-label="New set, repetitions and weight"
          aria-invalid={Boolean(errors.input)}
        />

        {controlBlock}
      </div>
      {timeMode === 'custom' ? restTimer : null}
    </div>
  )

  const parsedBlock = (
    <div className={styles.setBlock}>
      <div className={styles.set}>
        <span className={styles.setText}>
          {repetitions ? (
            <>
              <span className={styles.setNum}>{repetitions}</span>
              <span className={styles.setLabel}>repetitions</span>
            </>
          ) : null}
          {repetitions && weight ? (
            <span className={styles.setDot} aria-hidden="true">
              ·
            </span>
          ) : null}
          {weight ? (
            <>
              <span className={styles.setNum}>{weight}</span>
              <span className={styles.setLabel}>kg</span>
            </>
          ) : null}
        </span>

        <EditButton onClick={() => setFormState('input')} />
      </div>

      {timeMode === 'custom' ? restTimer : null}
    </div>
  )

  return formState === 'input' ? input : parsedBlock
}

export default SetInput
