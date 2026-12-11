import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'

import { LinkButton, ErrorIcon, ErrorMessage, ConfirmIcon, EditIcon } from '@/shared/ui'

import {
  createWorkoutDateSchema,
  type WorkoutDate as WorkoutDateType,
} from '../../model/WorkoutDateSchema'

import styles from './WorkoutDate.module.scss'

const WorkoutDate = ({ setDate }: { setDate: (date: string | null) => void }) => {
  const t = useTranslations('entities.workout')

  const [state, setState] = useState(false)

  const isSubmittedRef = useRef(false)

  const {
    register,
    trigger,
    getValues,
    formState: { errors },
  } = useForm<WorkoutDateType>({
    mode: 'onChange',
    resolver: zodResolver(createWorkoutDateSchema(t)),
    defaultValues: {
      day: '',
      month: '',
      year: '',
    },
  })

  const { day, month, year } = getValues()

  const onClick = async () => {
    if (!isSubmittedRef.current) {
      isSubmittedRef.current = true
    }

    const isValid = await trigger()

    if (isValid) {
      setDate(`${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`)
      setState(true)
    }
  }

  const registerDatePart = (name: 'day' | 'month' | 'year') => {
    const field = register(name)
    return {
      ...field,
      onChange: async (e: React.ChangeEvent<HTMLInputElement>) => {
        await field.onChange(e)
        if (isSubmittedRef.current) {
          await trigger()
        }
      },
    }
  }

  const rootError = errors.root?.message

  const dayError = Boolean((errors.day?.message || rootError) && isSubmittedRef.current)
  const monthError = Boolean((errors.month?.message || rootError) && isSubmittedRef.current)
  const yearError = Boolean((errors.year?.message || rootError) && isSubmittedRef.current)

  const errorMessage = isSubmittedRef.current
    ? (errors.day?.message ?? errors.month?.message ?? errors.year?.message ?? rootError)
    : undefined

  const controls = !errorMessage ? (
    <LinkButton onClick={onClick}>
      <ConfirmIcon />
    </LinkButton>
  ) : (
    <ErrorIcon />
  )

  return state ? (
    <fieldset className={styles.root}>
      <div className={styles.fields}>
        <div className={`${styles.field} ${styles.fieldDay}`}>
          <span className={styles.value}>{day}</span>
        </div>

        <span className={styles.divider} aria-hidden="true">
          /
        </span>

        <div className={`${styles.field} ${styles.fieldMonth}`}>
          <span className={styles.value}>{month}</span>
        </div>

        <span className={styles.divider} aria-hidden="true">
          /
        </span>

        <div className={`${styles.field} ${styles.fieldYear}`}>
          <span className={styles.value}>{year}</span>
        </div>

        <div className={`${styles.confirm} ${styles.confirmEdit}`}>
          <LinkButton
            onClick={() => {
              setDate(null)
              setState(false)
            }}
          >
            <EditIcon />
          </LinkButton>
        </div>
      </div>
    </fieldset>
  ) : (
    <fieldset className={styles.root}>
      <div className={styles.fields}>
        <label className={`${styles.field} ${styles.fieldDay}`}>
          <span className="visually-hidden">{t('day')}</span>
          <input
            {...registerDatePart('day')}
            className={`${styles.input} ${dayError ? styles.inputError : ''}`}
            type="text"
            inputMode="numeric"
            placeholder={t('dayPlaceholder')}
            maxLength={2}
          />
        </label>

        <span className={styles.divider} aria-hidden="true">
          /
        </span>

        <label className={`${styles.field} ${styles.fieldMonth}`}>
          <span className="visually-hidden">{t('month')}</span>
          <input
            {...registerDatePart('month')}
            className={`${styles.input} ${monthError ? styles.inputError : ''}`}
            type="text"
            inputMode="numeric"
            placeholder={t('monthPlaceholder')}
            maxLength={2}
          />
        </label>

        <span className={styles.divider} aria-hidden="true">
          /
        </span>

        <label className={`${styles.field} ${styles.fieldYear}`}>
          <span className="visually-hidden">{t('year')}</span>
          <input
            {...registerDatePart('year')}
            className={`${styles.input} ${yearError ? styles.inputError : ''}`}
            type="text"
            inputMode="numeric"
            placeholder={t('yearPlaceholder')}
            maxLength={4}
          />
        </label>

        <div className={styles.confirm}>{controls}</div>
      </div>

      <ErrorMessage id="workout-date-error" errorMessage={errorMessage} />
    </fieldset>
  )
}

export default WorkoutDate
