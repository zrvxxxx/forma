import { zodResolver } from '@hookform/resolvers/zod'
import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'

import parser from '@/shared/lib/parser'
import EditButton from '@/shared/ui/editButton'
import ErrorIcon from '@/shared/ui/errorIcon'

import { SetInputSchema, type SetInput as SetInputType } from '../model/SetInputSchema'
import type { SetInputProps } from '../model/types'

import styles from './SetInput.module.scss'

const SetInput = ({
  timeMode = 'base',
  setIsModalActive,
  restTime,
  addSetValues
}: SetInputProps) => {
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
  const kg = parser(getValues().input).second

  const confirmSet = async () => {
    if (!isSubmittedRef.current) {
      isSubmittedRef.current = true
    }

    const isValid = await trigger('input')
    if (!isValid) {
      setFocus('input')
    } else {
      addSetValues(
        repetitions ? repetitions : null,
        kg ? kg : null
      )
      setFormState('parsedBlock')
    }

    setIsClickingButton(false)
  }

  const controlBlock =
    errors.input && !isClickingButton && isSubmittedRef.current ? (
      <ErrorIcon />
    ) : (
      <button
        type="button"
        className={styles.setConfirm}
        aria-label="Confirm set"
        onMouseDown={() => setIsClickingButton(true)}
        onClick={confirmSet}
      >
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
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </button>
    )

  const restTimer =
    timeMode === 'custom' ? (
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
    ) : null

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
      {restTimer}
    </div>
  )

  const parsedBlock = (
    <div className={styles.setBlock}>
      <div className={styles.set}>
        <span className={styles.setText}>
          {parser(getValues().input).first ? (
            <>
              <span className={styles.setNum}>{parser(getValues().input).first}</span>
              <span className={styles.setLabel}>repetitions</span>
            </>
          ) : null}
          {parser(getValues().input).first && parser(getValues().input).second ? (
            <span className={styles.setDot} aria-hidden="true">
              ·
            </span>
          ) : null}
          {parser(getValues().input).second ? (
            <>
              <span className={styles.setNum}>{parser(getValues().input).second}</span>
              <span className={styles.setLabel}>kg</span>
            </>
          ) : null}
        </span>

        <EditButton onClick={() => setFormState('input')} />
      </div>

      {restTimer}
    </div>
  )

  return formState === 'input' ? input : parsedBlock
}

export default SetInput
