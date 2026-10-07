import { useRef } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { RestTimeAddModalSchema, type RestTimeAddModal as RestTimeAddModalType } from '../model/RestTimeAddModalSchema.ts'
import { RestTimeAddModalProps } from '../model/types.ts'

import styles from './RestTimeAddModal.module.scss'

const RestTimeAddModal = (props: RestTimeAddModalProps) => {
  const { 
    seconds = '00',
    minutes = '01',
    setIsModalActive,
  } = props

  const overlayRef = useRef(null)

  const {
    register,
  } = useForm<RestTimeAddModalType>({
    resolver: zodResolver(RestTimeAddModalSchema),
    defaultValue: {
      minutes: '',
      seconds: '',
    }
  })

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
              className={styles.timeInput}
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
              className={styles.timeInput}
            />
            <span className={styles.timeUnit}>Sec</span>
          </label>
        </div>

        <div className={styles.modalActions}>
          <button 
            type="button" 
            className={styles.buttonPrimary}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}

export default RestTimeAddModal
