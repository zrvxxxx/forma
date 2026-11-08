import { zodResolver } from '@hookform/resolvers/zod'
import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'

import { LinkButton, ErrorIcon, ErrorMessage, ConfirmIcon, EditIcon } from '@/shared/ui'

import {
  WorkoutDateSchema,
  type WorkoutDate as WorkoutDateType,
} from '../../model/WorkoutDateSchema'

import styles from './WorkoutDate.module.scss'

const WorkoutDate = ({
  isActive,
  setDate,
}: {
  isActive: boolean
  setDate: (date: string | null) => void
}) => {
  const [state, setState] = useState(false)

  const isSubmittedRef = useRef(false)

  const {
    register,
    trigger,
    getValues,
    formState: { errors },
  } = useForm<WorkoutDateType>({
    mode: 'onChange',
    resolver: zodResolver(WorkoutDateSchema),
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

  const dayError = errors.day?.message && isSubmittedRef.current
  const monthError = errors.month?.message && isSubmittedRef.current
  const yearError = errors.year?.message && isSubmittedRef.current
  const errorMessage = isSubmittedRef.current
    ? (errors.day?.message ?? errors.month?.message ?? errors.year?.message)
    : undefined

  const controls = !errorMessage ? (
    <LinkButton onClick={onClick}>
      <ConfirmIcon />
    </LinkButton>
  ) : (
    <ErrorIcon />
  )

  if (!isActive) {
    return null
  }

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
          <span className="visually-hidden">Day</span>
          <input
            {...register('day')}
            className={`${styles.input} ${dayError ? styles.inputError : ''}`}
            type="text"
            inputMode="numeric"
            placeholder="DD"
            maxLength={2}
          />
        </label>

        <span className={styles.divider} aria-hidden="true">
          /
        </span>

        <label className={`${styles.field} ${styles.fieldMonth}`}>
          <span className="visually-hidden">Month</span>
          <input
            {...register('month')}
            className={`${styles.input} ${monthError ? styles.inputError : ''}`}
            type="text"
            inputMode="numeric"
            placeholder="MM"
            maxLength={2}
          />
        </label>

        <span className={styles.divider} aria-hidden="true">
          /
        </span>

        <label className={`${styles.field} ${styles.fieldYear}`}>
          <span className="visually-hidden">Year</span>
          <input
            {...register('year')}
            className={`${styles.input} ${yearError ? styles.inputError : ''}`}
            type="text"
            inputMode="numeric"
            placeholder="YYYY"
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
