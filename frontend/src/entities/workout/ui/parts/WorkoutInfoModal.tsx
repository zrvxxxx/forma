import { useTranslations } from 'next-intl'
import { useMemo, useState } from 'react'

import type { Set } from '@/entities/set/model/types'
import DeleteWorkout from '@/features/deleteWorkout'
import timeParser from '@/shared/lib/timeParser'
import { CrossIcon, LinkButton } from '@/shared/ui'

import type { Workout } from '../../model/types'

import styles from './WorkoutInfoModal.module.scss'

const WorkoutInfoModal = ({
  workout,
  setIsActive,
}: {
  workout: Workout
  setIsActive: () => void
}) => {
  const t = useTranslations('entities.workout')
  const [allTime, setAllTime] = useState(0)

  let allRestTime = 0

  const renderSets = (sets: Set[]) => {
    return sets.map((set, i) => {
      if (set.restTime) {
        const time = timeParser(set.restTime) as { minutes: string; seconds: string }
        allRestTime += Number(set.restTime)

        return (
          <li className={styles.setItem} key={crypto.randomUUID()}>
            <span className={styles.setTag}>{t('setTag', { index: i + 1 })}</span>
            <span className={styles.setValue}>
              {set.weight && set.weight > 0
                ? `${set.weight} ${t('kg')} × `
                : `${set.repetitions} ${t('repetitions')}`}
            </span>
            <span
              className={styles.setRest}
            >{`${Number(time.minutes) > 0 ? `${time.minutes} ${t('min')}` : ''} ${`${time.seconds} ${t('sec')}`}`}</span>
          </li>
        )
      }

      return (
        <li className={styles.setItem} key={crypto.randomUUID()}>
          <span className={styles.setTag}>{t('setTag', { index: i + 1 })}</span>
          <span className={styles.setValue}>
            {set.weight && set.weight > 0
              ? `${set.weight} ${t('kg')} × `
              : `${set.repetitions} ${t('repetitions')}`}
          </span>
        </li>
      )
    })
  }

  const renderExercises = useMemo(() => {
    const render = workout.exercises.map((exercise) => {
      if (exercise.restTime) {
        const time = timeParser(exercise.restTime) as { minutes: string; seconds: string }
        allRestTime += Number(exercise.restTime) * exercise.sets.length

        return (
          <li className={styles.exerciseItem} key={crypto.randomUUID()}>
            <div className={styles.exerciseHead}>
              <span className={styles.exerciseName}>{exercise.name}</span>
              <div className={styles.exerciseMeta}>
                <span className={styles.exerciseSummary}>
                  {exercise.sets.length} {t('sets')}
                </span>
                <span
                  className={styles.exerciseSummary}
                >{`${Number(time.minutes) > 0 ? `${time.minutes} ${t('min')}` : ''} ${`${time.seconds} ${t('sec')}`}`}</span>
              </div>
            </div>
            <ul className={styles.setList}>{renderSets(exercise.sets)}</ul>
          </li>
        )
      }

      return (
        <li className={styles.exerciseItem} key={crypto.randomUUID()}>
          <div className={styles.exerciseHead}>
            <span className={styles.exerciseName}>{exercise.name}</span>
            <div className={styles.exerciseMeta}>
              <span className={styles.exerciseSummary}>
                {exercise.sets.length} {t('sets')}
              </span>
            </div>
          </div>
          <ul className={styles.setList}>{renderSets(exercise.sets)}</ul>
        </li>
      )
    })

    setAllTime(allRestTime)

    return render
  }, [workout])

  const { minutes, seconds } = timeParser(allTime) as { minutes: string; seconds: string }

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
            <h3 id="workout-date" className={styles.detailDate}>
              {workout.date}
            </h3>
            <span className={styles.detailTime}>
              {`${Number(minutes) > 0 ? `${minutes} ${t('min')}` : ''} ${`${seconds} ${t('sec')}`}`}
            </span>
          </div>
          <LinkButton onClick={setIsActive} width="40px" height="40px" ariaLabel={t('close')}>
            <CrossIcon />
          </LinkButton>
        </div>

        <div className={styles.detailBody}>
          <section aria-labelledby="detail-exercises-title">
            <h4 id="detail-exercises-title" className={styles.detailSectionTitle}>
              {t('exercises')}
            </h4>

            <ul className={styles.exerciseList}>{renderExercises}</ul>
          </section>

          {workout.nextNote ? (
            <section aria-labelledby="detail-next-title">
              <h4 id="detail-next-title" className={styles.detailSectionTitle}>
                {t('nextSession')}
              </h4>
              <p className={`${styles.note} ${styles.notePlan}`}>{workout.nextNote}</p>
            </section>
          ) : null}

          {workout.review ? (
            <section aria-labelledby="detail-review-title">
              <h4 id="detail-review-title" className={styles.detailSectionTitle}>
                {t('review')}
              </h4>
              <p className={styles.note}>{workout.review}</p>
            </section>
          ) : null}
        </div>

        <div className={styles.detailFooter}>
          <DeleteWorkout id={workout.id} />
        </div>
      </div>
    </div>
  )
}

export default WorkoutInfoModal
