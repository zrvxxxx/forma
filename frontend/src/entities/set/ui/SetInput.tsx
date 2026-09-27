import { zodResolver } from '@hookform/resolvers/zod'
import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'

import ErrorIcon from '@/shared/ui/errorIcon'

import { SetInputSchema, type SetInput as SetInputType } from '../model/SetInputSchema'

import styles from './SetInput.module.scss'

const SetInput = ({ timeMode = 'base' }) => {
  const [isClickingButton, setIsClickingButton] = useState(false)

  const isSubmittedRef = useRef(false)
  
  const {
    register,
    trigger,
    setFocus,
    formState: { errors },
  } = useForm<SetInputType>({
    mode: 'onTouched',
    resolver: zodResolver(SetInputSchema),
    defaultValues: {
      input: '',
    },
  })

  const confirmSet = async () => {
    if (!isSubmittedRef.current) {
      isSubmittedRef.current = true
    }
    
    const isValid = await trigger('input')
    if (!isValid) {
      setFocus('input')
    }

    setIsClickingButton(false)
  }

  const controlBlock =
    (errors.input && !isClickingButton && isSubmittedRef.current) ? (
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
      <button type="button" className={styles.setRestTimer}>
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
      </button>
    ) : null

  return (
    <>
      <div className={styles.setBlock}>
        <div className={`${styles.set} ${(errors.input && isSubmittedRef.current) ? styles.setError : ''}`}>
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
    </>
  )
}

export default SetInput
