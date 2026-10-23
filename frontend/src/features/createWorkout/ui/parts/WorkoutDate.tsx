import { ConfirmButton } from '@/shared/ui'

import styles from './WorkoutDate.module.scss'

const WorkoutDate = () => {
  return (
    <fieldset className={styles.root}>
      <div className={styles.fields}>
        <label className={`${styles.field} ${styles.fieldDay}`}>
          <span className="visually-hidden">Day</span>
          <input
            className={styles.input}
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
            className={styles.input}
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
            className={styles.input}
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
