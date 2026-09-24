import EditButton from '@/shared/ui/editButton'

import type { ExerciseCreateBlockProps } from '../model/types'

import styles from './ExerciseCreateBlock.module.scss'

const ExerciseCreateBlock = ({ title, timeMode = 'base' }: ExerciseCreateBlockProps) => {
  const restRow = timeMode === 'base' 
    ? (
      <button type="button" className={styles.restRow}>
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
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
        <span className={styles.restLabel}>Rest</span>
        <span className={styles.restValue}>03:00</span>
        <span className={styles.restCaret} aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            width={15}
            height={15}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </button>
    )
    : (
      <button type="button" className={styles.restRow}>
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
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
        <span className={styles.restLabel}>Rest per set</span>
        <span className={`${styles.restBadge} ${styles.restBadgeActive}`} aria-hidden="true">
          Custom
        </span>
        <span className={styles.restCaret} aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            width={15}
            height={15}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </button>
    )
  
  return (
    <>
      <section className={styles.exercise} aria-label={title}>
        <div className={styles.exerciseHeader}>
          <h2 className={styles.exerciseName}>{title}</h2>
          <button type="button" className={styles.completeButton} aria-label="Complete exercise">
            <svg
              viewBox="0 0 24 24"
              width={16}
              height={16}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>
  
        {restRow}
  
        <div className={styles.sets}>
          <div className={styles.setBlock}>
            <div className={styles.set}>
              <span className={styles.setText}>
                <span className={styles.setNum}>10</span>
                <span className={styles.setLabel}>repetitions</span>
                <span className={styles.setDot} aria-hidden="true">
                  ·
                </span>
                <span className={styles.setNum}>20</span>
                <span className={styles.setLabel}>kg</span>
              </span>
              <EditButton />
            </div>
            <span className={styles.setRestTimer}>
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
            </span>
          </div>
          
          <div className={styles.setBlock}>
            <div className={styles.set}>
              <span className={styles.setText}>
                <span className={styles.setNum}>10</span>
                <span className={styles.setLabel}>repetitions</span>
                <span className={styles.setDot} aria-hidden="true">
                  ·
                </span>
                <span className={styles.setNum}>20</span>
                <span className={styles.setLabel}>kg</span>
              </span>
              <EditButton />
            </div>
            <span className={styles.setRestTimer}>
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
            </span>
          </div>
  
          <div className={styles.setBlock}>
            <div className={styles.set}>
              <span className={styles.setText}>
                <span className={styles.setNum}>10</span>
                <span className={styles.setLabel}>repetitions</span>
              </span>
              <EditButton />
            </div>
            <span className={styles.setRestTimer}>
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
            </span>
          </div>
  
          <input
            className={`${styles.set} ${styles.setInput}`}
            type="text"
            placeholder="reps!weight"
            aria-label="New set, repetitions and weight"
          />
        </div>
      </section>

      <div className={styles.modalOverlay} role="presentation">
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
            <button type="button" className={styles.iconButton} aria-label="Close">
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
  
          <div className={styles.picker}>
            <div className={styles.pickerCol} aria-hidden="true">
              <span className={styles.pickerValue}>02</span>
              <span className={`${styles.pickerValue} ${styles.pickerSelected}`}>03</span>
              <span className={styles.pickerValue}>04</span>
            </div>
            <span className={styles.pickerColon} aria-hidden="true">
              :
            </span>
            <div className={styles.pickerCol} aria-hidden="true">
              <span className={styles.pickerValue}>59</span>
              <span className={`${styles.pickerValue} ${styles.pickerSelected}`}>00</span>
              <span className={styles.pickerValue}>01</span>
            </div>
          </div>
  
          <div className={styles.pickerUnits} aria-hidden="true">
            <span className={styles.pickerUnit}>Min</span>
            <span className={styles.pickerUnit}>Sec</span>
          </div>
  
          <div className={styles.modalActions}>
            <button type="button" className={styles.buttonPrimary}>
              Save
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default ExerciseCreateBlock
