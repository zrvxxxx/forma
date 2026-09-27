import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import ErrorIcon from '@/shared/ui/errorIcon'

import { SetInputSchema, type SetInput as SetInputType } from '../model/SetInputSchema'

import styles from './SetInput.module.scss'

const SetInput = ({ timeMode = 'base' }) => {
  const {
    register,
    trigger,
    formState: { errors, },
  } = useForm<SetInputType>({
    resolver: zodResolver(SetInputSchema),
    defaultValues: {
      input: ''
    }
  })
  
  const restTimer = timeMode === 'custom' ? (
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
        <div className={`${styles.set} ${errors.input ? styles.setError : ''}`}>
          <input
            {...register('input')}
            className={styles.setInput}
            type="text"
            placeholder="reps!weight"
            aria-label="New set, repetitions and weight"
            aria-invalid={Boolean(errors.input)}
          />

          {errors.input ? (
            <ErrorIcon />
          ) : (
            <button
              type="button"
              className={styles.setConfirm}
              aria-label="Confirm set"
              onClick={async () => await trigger('input')}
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
          )}
        </div>
        {restTimer}
      </div>
    </>
  )
}

export default SetInput