'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'

import WorkoutCard from '@/entities/workout'
import { Empty } from '@/shared/ui'

import useWorkoutsQuery from '../model/useWorkoutsQuery'

import styles from './WorkoutHistory.module.scss'

const WorkoutHistory = () => {
  const t = useTranslations('widgets.workoutHistory')
  const loaderRef = useRef(null)

  const { data, fetchNextPage, hasNextPage } = useWorkoutsQuery()

  const renderWorkouts = () => {
    const workouts = data?.flat()
    if (!workouts) {
      return null
    }

    const dateArr = []

    for (const workout of workouts) {
      if (dateArr[dateArr.length - 1] !== workout.date.slice(0, 7)) {
        dateArr.push(workout.date.slice(0, 7))
      }
    }

    return dateArr.map((date) => {
      return (
        <section className={styles.month} key={date}>
          <h2 className={styles.monthTitle}>{date}</h2>

          <ul className={styles.list}>
            {workouts
              .filter((workout) => workout.date.slice(0, 7) === date)
              .map((workout) => {
                return <WorkoutCard workout={workout} key={workout.id} />
              })}
          </ul>
        </section>
      )
    })
  }

  useEffect(() => {
    const loaderTarget = loaderRef.current
    if (!loaderTarget) {
      return
    }

    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries

      if (entry.isIntersecting && hasNextPage) {
        fetchNextPage()
      }
    })

    observer.observe(loaderTarget)

    return () => observer.disconnect()
  }, [fetchNextPage, hasNextPage])

  return (
    <>
      {data?.flat().length === 0 ? (
        <div className={styles.emptyWrapper}>
          <Empty text={t('emptyWorkout')} />
        </div>
      ) : null}

      {renderWorkouts()}

      <div ref={loaderRef} />
    </>
  )
}

export default WorkoutHistory
