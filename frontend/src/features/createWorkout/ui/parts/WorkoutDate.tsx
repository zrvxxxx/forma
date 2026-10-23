import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { ConfirmButton } from '@/shared/ui'

import { WorkoutDateSchema, type WorkoutDate as WorkoutDateType } from '../../model/WorkoutDateSchema'

import styles from './WorkoutDate.module.scss'

const WorkoutDate = () => {
  const {
    register,
    formState: { errors }
  } = useForm<WorkoutDateType>({
    resolver: zodResolver(WorkoutDateSchema),
    defaultValues: {
      day: '',
      month: '',
      year: ''
    }
  })

  const dayError = errors.day?.message
  const monthError = errors.month?.message
  const yearError = errors.year?.message

  return (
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

        <div className={styles.confirm}>
          <ConfirmButton onClick={() => {}} />
        </div>
      </div>
    </fieldset>
  )
}

export default WorkoutDate
