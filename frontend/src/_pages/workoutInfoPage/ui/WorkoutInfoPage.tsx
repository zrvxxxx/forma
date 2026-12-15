import { notFound } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import z from 'zod'

import DeleteWorkout from '@/features/deleteWorkout'
import timeParser from '@/shared/lib/timeParser'
import { Container, Header } from '@/shared/ui'

import type { MockWorkoutExercise } from '../model/mockWorkout'
import { createMockWorkout } from '../model/mockWorkout'

import styles from './WorkoutInfoPage.module.scss'

const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)

const formatWorkoutDate = (date: string, locale: string) => {
  const [year, month, day] = date.slice(0, 10).split('-').map(Number)

  if (!year || !month || !day) {
    return date
  }

  const formatted = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)))

  return capitalize(formatted)
}

const getExerciseRestSeconds = (exercise: MockWorkoutExercise) => {
  if (exercise.restType === 'base') {
    return (exercise.restTime ?? 0) * exercise.sets.length
  }

  return exercise.sets.reduce((total, set) => total + (set.restTime ?? 0), 0)
}

const WorkoutInfoPage = ({ id }: { id: string }) => {
  const t = useTranslations('entities.workout')
  const pageT = useTranslations('pages')
  const locale = useLocale()

  if (!z.uuid().safeParse(id).success) {
    notFound()
  }

  const workout = createMockWorkout(id)
  const totalRestTime = workout.exercises.reduce(
    (total, exercise) => total + getExerciseRestSeconds(exercise),
    0,
  )

  const formatTime = (seconds: number | null) => {
    const parsed = timeParser(seconds ?? 0)

    if (!parsed) {
      return ''
    }

    return [
      Number(parsed.minutes) > 0 ? `${parsed.minutes} ${t('min')}` : null,
      `${parsed.seconds} ${t('sec')}`,
    ]
      .filter(Boolean)
      .join(' ')
  }

  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container width="640px">
        <Header title={workout.name ?? pageT('workout')} href="/workouts" />

        <article className={styles.workout}>
          <header className={styles.workoutHeader}>
            <time className={styles.workoutDate} dateTime={workout.date}>
              {formatWorkoutDate(workout.date, locale)}
            </time>
            <span className={styles.workoutTime}>{formatTime(totalRestTime)}</span>
          </header>

          <div className={styles.workoutBody}>
            <section aria-labelledby="workout-exercises-title">
              <h2 id="workout-exercises-title" className={styles.sectionTitle}>
                {t('exercises')}
              </h2>

              <ul className={styles.exerciseList}>
                {workout.exercises.map((exercise) => (
                  <li className={styles.exerciseItem} key={exercise.id}>
                    <div className={styles.exerciseHead}>
                      <h3 className={styles.exerciseName}>{exercise.name}</h3>
                      <div className={styles.exerciseMeta}>
                        <span className={styles.exerciseSummary}>
                          {exercise.sets.length} {t('sets')}
                        </span>
                        {exercise.restType === 'base' && exercise.restTime ? (
                          <span className={styles.exerciseSummary}>
                            {formatTime(exercise.restTime)}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <ul className={styles.setList}>
                      {exercise.sets.map((set, index) => (
                        <li className={styles.setItem} key={set.id}>
                          <span className={styles.setTag}>{t('setTag', { index: index + 1 })}</span>
                          <span className={styles.setValue}>
                            {`${set.repetitions} ${t('repetitions')}`}
                            {set.weight && set.weight > 0 ? ` · ${set.weight} ${t('kg')}` : ''}
                          </span>
                          {set.restTime ? (
                            <span className={styles.setRest}>{formatTime(set.restTime)}</span>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </section>

            {workout.nextNote ? (
              <section aria-labelledby="workout-next-title">
                <h2 id="workout-next-title" className={styles.sectionTitle}>
                  {t('nextSession')}
                </h2>
                <p className={`${styles.note} ${styles.notePlan}`}>{workout.nextNote}</p>
              </section>
            ) : null}

            {workout.review ? (
              <section aria-labelledby="workout-review-title">
                <h2 id="workout-review-title" className={styles.sectionTitle}>
                  {t('review')}
                </h2>
                <p className={styles.note}>{workout.review}</p>
              </section>
            ) : null}
          </div>

          <div className={styles.workoutFooter}>
            <DeleteWorkout id={workout.id} />
          </div>
        </article>
      </Container>
    </main>
  )
}

export default WorkoutInfoPage
