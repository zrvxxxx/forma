'use client'

import dynamic from 'next/dynamic'
import { useLocale, useTranslations } from 'next-intl'
import { Suspense } from 'react'

import type { WorkoutDetailsExercise } from '@/entities/workout/model/types'
import DeleteWorkout from '@/features/deleteWorkout'
import timeParser from '@/shared/lib/timeParser'
import { Container, Header } from '@/shared/ui'

import useWorkoutQuery from '../model/useWorkoutQuery'

import MuscleGroupChartSkeleton from './parts/MuscleGroupChart.skeleton'
import styles from './WorkoutInfoPage.module.scss'
import WorkoutInfoPageSkeleton from './WorkoutInfoPage.skeleton'

const MuscleGroupChart = dynamic(() => import('./parts/MuscleGroupChart'))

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

const getExerciseRestSeconds = (exercise: WorkoutDetailsExercise) => {
  if (exercise.restType === 'base') {
    return (exercise.restTime ?? 0) * exercise.sets.length
  }

  return exercise.sets.reduce((total, set) => total + (set.restTime ?? 0), 0)
}

const WorkoutInfoPage = ({ id }: { id: string }) => {
  const t = useTranslations('entities.workout')
  const pageT = useTranslations('pages')
  const commonT = useTranslations('common')
  const locale = useLocale()

  const { data: workout, isPending } = useWorkoutQuery()

  if (isPending) {
    return <WorkoutInfoPageSkeleton label={commonT('loading')} />
  }

  if (!workout) {
    return null
  }

  const totalRestTime = workout.exercises.reduce(
    (total, exercise) => total + getExerciseRestSeconds(exercise),
    0,
  )
  const totalSets = workout.exercises.reduce((total, exercise) => total + exercise.sets.length, 0)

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
      <Container width="860px">
        <Header title={workout.name ?? pageT('workout')} href="/workouts" />

        <article className={styles.workout}>
          <section className={styles.overview} aria-labelledby="workout-date-title">
            <div className={styles.overviewMain}>
              <span id="workout-date-title" className={styles.overviewLabel}>
                {t('date')}
              </span>
              <time className={styles.overviewDate} dateTime={workout.date}>
                {formatWorkoutDate(workout.date, locale)}
              </time>
            </div>

            <dl className={styles.metrics}>
              <div className={styles.metric}>
                <dt className={styles.metricLabel}>{t('totalTime')}</dt>
                <dd className={styles.metricValue}>{formatTime(totalRestTime)}</dd>
              </div>
              <div className={styles.metric}>
                <dt className={styles.metricLabel}>{t('exercises')}</dt>
                <dd className={styles.metricValue}>{workout.exercises.length}</dd>
              </div>
              <div className={styles.metric}>
                <dt className={styles.metricLabel}>{t('sets')}</dt>
                <dd className={styles.metricValue}>{totalSets}</dd>
              </div>
            </dl>
          </section>

          <Suspense fallback={<MuscleGroupChartSkeleton label={commonT('loading')} />}>
            <MuscleGroupChart exercises={workout.exercises} />
          </Suspense>

          <div className={styles.layout}>
            <section aria-labelledby="workout-exercises-title">
              <header className={styles.sectionHead}>
                <h2 id="workout-exercises-title" className={styles.sectionTitle}>
                  {t('exercises')}
                </h2>
              </header>

              <ul className={styles.exerciseList}>
                {workout.exercises.map((exercise, exerciseIndex) => (
                  <li className={styles.exerciseCard} key={exercise.id}>
                    <div className={styles.exerciseHead}>
                      <div className={styles.exerciseTitleGroup}>
                        <span className={styles.exerciseIndex} aria-hidden="true">
                          {String(exerciseIndex + 1).padStart(2, '0')}
                        </span>
                        <h3 className={styles.exerciseName}>{exercise.name}</h3>
                      </div>

                      <div className={styles.exerciseMeta}>
                        <span className={styles.metaPill}>
                          {exercise.sets.length} {t('sets')}
                        </span>
                        {exercise.restType === 'base' && exercise.restTime ? (
                          <span className={styles.metaPill}>{formatTime(exercise.restTime)}</span>
                        ) : null}
                      </div>
                    </div>

                    <ul className={styles.setList}>
                      {exercise.sets.map((set, index) => (
                        <li className={styles.setRow} key={set.id}>
                          <span className={styles.setIndex}>
                            {t('setTag', { index: index + 1 })}
                          </span>
                          <span className={styles.setValues}>
                            <span>
                              <strong>{set.repetitions}</strong> {t('repetitions')}
                            </span>
                            {set.weight && set.weight > 0 ? (
                              <span>
                                <strong>{set.weight}</strong> {t('kg')}
                              </span>
                            ) : null}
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

            <aside className={styles.aside}>
              {workout.nextNote ? (
                <section
                  className={`${styles.noteCard} ${styles.notePlan}`}
                  aria-labelledby="workout-next-title"
                >
                  <h2 id="workout-next-title" className={styles.noteTitle}>
                    {t('nextSession')}
                  </h2>
                  <p className={styles.noteText}>{workout.nextNote}</p>
                </section>
              ) : null}

              {workout.review ? (
                <section className={styles.noteCard} aria-labelledby="workout-review-title">
                  <h2 id="workout-review-title" className={styles.noteTitle}>
                    {t('review')}
                  </h2>
                  <p className={styles.noteText}>{workout.review}</p>
                </section>
              ) : null}
            </aside>
          </div>

          <div className={styles.actions}>
            <DeleteWorkout id={id} />
          </div>
        </article>
      </Container>
    </main>
  )
}

export default WorkoutInfoPage
