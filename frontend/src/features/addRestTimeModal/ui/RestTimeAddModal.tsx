import { zodResolver } from '@hookform/resolvers/zod'
import { useRef } from 'react'
import { useForm } from 'react-hook-form'

import ErrorIcon from '@/shared/ui/errorIcon'

import { RestTimeAddModalSchema, type RestTimeAddModal as RestTimeAddModalType } from '../model/RestTimeAddModalSchema.ts'
import { RestTimeAddModalProps } from '../model/types.ts'

import styles from './RestTimeAddModal.module.scss'

const RestTimeAddModal = (props: RestTimeAddModalProps) => {
  const { 
    seconds = '00',
    minutes = '01',
    setIsModalActive,
  } = props

  const isSubmittedRef = useRef(false)

  const overlayRef = useRef(null)

  const {
    register,
    trigger,
    formState: { errors },
  } = useForm<RestTimeAddModalType>({
    mode: 'onTouched',
    resolver: zodResolver(RestTimeAddModalSchema),
    defaultValue: {
      minutes: '',
      seconds: '',
    }
  })

  const save = async () => {
    if (!isSubmittedRef.current) {
      isSubmittedRef.current = true
    }

    await trigger()
  }

  const minutesError = errors.minutes?.message
  const secondsError = errors.seconds?.message
  const errorMessage = minutesError ?? secondsError

  return (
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
        aria-labelledby="rest-time-title"
      >
        <div className={styles.modalHeader}>
          <h3 id="rest-time-title" className={styles.modalTitle}>
            Rest Time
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

        <div className={styles.timeInputs}>
          <label className={styles.timeField}>
            <input
              {...register('minutes')}
              type="text"
              inputMode="numeric"
              defaultValue={minutes}
              maxLength={2}
              aria-label="Minutes"
              aria-invalid={Boolean(minutesError)}
              aria-describedby={minutesError ? 'rest-time-error' : undefined}
              className={`${styles.timeInput} ${minutesError && isSubmittedRef.current ? styles.timeInputError : ''}`}
            />
            <span className={styles.timeUnit}>Min</span>
          </label>
          <span className={styles.timeColon} aria-hidden="true">
            :
          </span>
          <label className={styles.timeField}>
            <input
              {...register('seconds')}
              type="text"
              inputMode="numeric"
              defaultValue={seconds}
              maxLength={2}
              aria-label="Seconds"
              aria-invalid={Boolean(secondsError)}
              aria-describedby={secondsError ? 'rest-time-error' : undefined}
              className={`${styles.timeInput} ${secondsError && isSubmittedRef.current ? styles.timeInputError : ''}`}
            />
            <span className={styles.timeUnit}>Sec</span>
          </label>
        </div>

        {errorMessage && isSubmittedRef.current ? (
          <p id="rest-time-error" className={styles.error} role="alert">
            <ErrorIcon />
            <span className={styles.errorText}>{errorMessage}</span>
          </p>
        ) : null}

        <div className={styles.modalActions}>
          <button 
            type="button" 
            className={styles.buttonPrimary}
            onClick={save}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}

export default RestTimeAddModal
