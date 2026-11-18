import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { useRef } from 'react'
import { useForm } from 'react-hook-form'

import parser from '@/shared/lib/parser'
import { PrimaryButton, ErrorMessage } from '@/shared/ui'

import {
  createRestTimeAddModalSchema,
  type RestTimeAddModal as RestTimeAddModalType,
} from '../model/RestTimeAddModalSchema'
import type { RestTimeAddModalProps } from '../model/types'

import styles from './RestTimeAddModal.module.scss'

const RestTimeAddModal = (props: RestTimeAddModalProps) => {
  const t = useTranslations('entities.rest')
  const { initialTime, setTime, setIsModalActive } = props

  const isSubmittedRef = useRef(false)

  const overlayRef = useRef(null)

  const {
    register,
    trigger,
    getValues,
    formState: { errors },
  } = useForm<RestTimeAddModalType>({
    mode: 'onTouched',
    resolver: zodResolver(createRestTimeAddModalSchema(t)),
    defaultValues: {
      minutes: parser(initialTime, ':').first,
      seconds: parser(initialTime, ':').second,
    },
  })

  const save = async () => {
    if (!isSubmittedRef.current) {
      isSubmittedRef.current = true
    }

    const isValid = await trigger()
    if (isValid) {
      setTime(`${getValues().minutes.padStart(2, '0')}:${getValues().seconds.padStart(2, '0')}`)
      setIsModalActive()
    }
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
          setIsModalActive()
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
            {t('restTime')}
          </h3>
          <button
            type="button"
            className={styles.iconButton}
            aria-label={t('close')}
            onClick={() => setIsModalActive()}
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
              defaultValue={getValues().minutes}
              maxLength={2}
              aria-label={t('minutesAria')}
              aria-invalid={Boolean(minutesError)}
              aria-describedby={minutesError ? 'rest-time-error' : undefined}
              className={`${styles.timeInput} ${minutesError && isSubmittedRef.current ? styles.timeInputError : ''}`}
            />
            <span className={styles.timeUnit}>{t('minutes')}</span>
          </label>
          <span className={styles.timeColon} aria-hidden="true">
            :
          </span>
          <label className={styles.timeField}>
            <input
              {...register('seconds')}
              type="text"
              inputMode="numeric"
              defaultValue={getValues().seconds}
              maxLength={2}
              aria-label={t('secondsAria')}
              aria-invalid={Boolean(secondsError)}
              aria-describedby={secondsError ? 'rest-time-error' : undefined}
              className={`${styles.timeInput} ${secondsError && isSubmittedRef.current ? styles.timeInputError : ''}`}
            />
            <span className={styles.timeUnit}>{t('seconds')}</span>
          </label>
        </div>

        {errorMessage && isSubmittedRef.current ? (
          <ErrorMessage id="rest-time-error" errorMessage={errorMessage} />
        ) : null}

        <div className={styles.modalActions}>
          <PrimaryButton text={t('save')} onClick={save} />
        </div>
      </div>
    </div>
  )
}

export default RestTimeAddModal
