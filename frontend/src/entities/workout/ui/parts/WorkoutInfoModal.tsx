import { useState } from 'react'

import type { Set } from '@/entities/set/model/types'

import type { Workout } from '../../model/types'

import styles from './WorkoutInfoModal.module.scss'

const WorkoutInfoModal = ({
  workout,
  setIsActive,
}: {
  workout: Workout
  setIsActive: () => void
}) => {
  const [allTime, setAllTime] = useState(0)

  const renderSets = (sets: Set[]) => {
    return sets.map((set, i) => {
      if (set.restTime) {
        setAllTime(prev => prev + Number(set.restTime))
      }

      return (
        <li className={styles.setItem}>
          <span className={styles.setTag}>Set {i + 1}</span>
          <span className={styles.setValue}>
            {set.weight} kg × {set.repetitions}
          </span>
          <span className={styles.setRest}>{set?.restTime}</span>
        </li>
      )
    })
  }

  const renderExercises = () => {
    return workout.exercises.map((exercise) => {
      if (exercise.restTime) {
        setAllTime(prev => prev + Number(exercise.restTime))
      }

      return (
        <li className={styles.exerciseItem}>
          <div className={styles.exerciseHead}>
            <span className={styles.exerciseName}>{exercise.name}</span>
            <span className={styles.exerciseSummary}>{exercise.sets.length} Sets</span>
          </div>
          <ul className={styles.setList}>{renderSets(exercise.sets)}</ul>
        </li>
      )
    })
  }

  return (
    <div className={styles.modalOverlay} role="presentation">
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="workout-detail-title"
      >
        <div className={styles.detailHeader}>
          <div>
            <h3 id="workout-detail-title" className={styles.detailTitle}>
              Push Day
            </h3>
            <span className={styles.detailDate}>{workout.date} · {allTime} min</span>
          </div>
          <button
            type="button"
            className={styles.iconButton}
            aria-label="Close"
            onClick={setIsActive}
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

        <div className={styles.detailBody}>
          <section aria-labelledby="detail-exercises-title">
            <h4 id="detail-exercises-title" className={styles.detailSectionTitle}>
              Exercises
            </h4>

            <ul className={styles.exerciseList}>
              {renderExercises()}

              {/* <li className={styles.exerciseItem}> */}
              {/*   <div className={styles.exerciseHead}> */}
              {/*     <span className={styles.exerciseName}>Overhead Press</span> */}
              {/*     <span className={styles.exerciseSummary}>3 sets</span> */}
              {/*   </div> */}
              {/*   <ul className={styles.setList}> */}
              {/*     <li className={styles.setItem}> */}
              {/*       <span className={styles.setTag}>Set 1</span> */}
              {/*       <span className={styles.setValue}>50 kg × 8</span> */}
              {/*       <span className={styles.setRest}>02:30</span> */}
              {/*     </li> */}
              {/*     <li className={styles.setItem}> */}
              {/*       <span className={styles.setTag}>Set 2</span> */}
              {/*       <span className={styles.setValue}>50 kg × 8</span> */}
              {/*       <span className={styles.setRest}>03:00</span> */}
              {/*     </li> */}
              {/*     <li className={styles.setItem}> */}
              {/*       <span className={styles.setTag}>Set 3</span> */}
              {/*       <span className={styles.setValue}>50 kg × 7</span> */}
              {/*       <span className={styles.setRest}>03:00</span> */}
              {/*     </li> */}
              {/*   </ul> */}
              {/* </li> */}
              {/**/}
              {/* <li className={styles.exerciseItem}> */}
              {/*   <div className={styles.exerciseHead}> */}
              {/*     <span className={styles.exerciseName}>Triceps Pushdown</span> */}
              {/*     <span className={styles.exerciseSummary}>3 sets</span> */}
              {/*   </div> */}
              {/*   <ul className={styles.setList}> */}
              {/*     <li className={styles.setItem}> */}
              {/*       <span className={styles.setTag}>Set 1</span> */}
              {/*       <span className={styles.setValue}>30 kg × 12</span> */}
              {/*       <span className={styles.setRest}>01:30</span> */}
              {/*     </li> */}
              {/*     <li className={styles.setItem}> */}
              {/*       <span className={styles.setTag}>Set 2</span> */}
              {/*       <span className={styles.setValue}>30 kg × 12</span> */}
              {/*       <span className={styles.setRest}>02:00</span> */}
              {/*     </li> */}
              {/*     <li className={styles.setItem}> */}
              {/*       <span className={styles.setTag}>Set 3</span> */}
              {/*       <span className={styles.setValue}>32.5 kg × 10</span> */}
              {/*       <span className={styles.setRest}>02:00</span> */}
              {/*     </li> */}
              {/*   </ul> */}
              {/* </li> */}
            </ul>
          </section>

          {workout.nextNote ? (
            <section aria-labelledby="detail-next-title">
              <h4 id="detail-next-title" className={styles.detailSectionTitle}>
                Next Session
              </h4>
              <p className={`${styles.note} ${styles.notePlan}`}>
                {workout.nextNote}
              </p>
            </section>
          ) : null}

          {workout.review ? (
            <section aria-labelledby="detail-review-title">
              <h4 id="detail-review-title" className={styles.detailSectionTitle}>
                Review
              </h4>
              <p className={styles.note}>
                {workout.review}
              </p>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default WorkoutInfoModal
