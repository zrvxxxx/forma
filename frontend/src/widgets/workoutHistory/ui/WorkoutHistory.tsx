'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'

import WorkoutCard from '@/entities/workout'
import { Empty } from '@/shared/ui'

import useWorkoutsQuery from '../model/useWorkoutsQuery'

import styles from './WorkoutHistory.module.scss'
import WorkoutHistorySkeleton from './WorkoutHistory.skeleton'

const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)

const formatMonth = (monthKey: string, locale: string) => {
  const [year, month] = monthKey.split('-').map(Number)

  if (!year || !month) {
    return { month: monthKey, year: '' }
  }

  const date = new Date(Date.UTC(year, month - 1, 1))
  const monthName = new Intl.DateTimeFormat(locale, {
    month: 'long',
    timeZone: 'UTC',
  }).format(date)

  return { month: capitalize(monthName), year: String(year) }
}

const WorkoutHistory = () => {
  const t = useTranslations('widgets.workoutHistory')
  const commonT = useTranslations('common')
  const locale = useLocale()
  const loaderRef = useRef(null)

  const { data, fetchNextPage, hasNextPage, isPending, isFetchingNextPage } = useWorkoutsQuery()

  const renderWorkouts = () => {
    const workouts = data?.flat()
    if (!workouts) {
      return null
    }

    const monthKeys: string[] = []

    for (const workout of workouts) {
      const monthKey = workout.date?.slice(0, 7)

      if (monthKey && monthKeys[monthKeys.length - 1] !== monthKey) {
        monthKeys.push(monthKey)
      }
    }

    return monthKeys.map((monthKey) => {
      const { month, year } = formatMonth(monthKey, locale)

      return (
        <section className={styles.month} key={monthKey}>
          <h2 className={styles.monthTitle}>
            <span className={styles.monthName}>{month}</span>{' '}
            <span className={styles.monthYear}>{year}</span>
          </h2>

          <ul className={styles.list}>
            {workouts
              .filter((workout) => workout.date?.slice(0, 7) === monthKey)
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

  if (isPending) {
    return <WorkoutHistorySkeleton label={commonT('loading')} />
  }

  return (
    <>
      {data?.flat().length === 0 ? (
        <div className={styles.emptyWrapper}>
          <Empty text={t('emptyWorkout')} />
        </div>
      ) : null}

      {renderWorkouts()}

      {isFetchingNextPage ? (
        <div
          className={styles.skeletonNextPage}
          role="status"
          aria-label={commonT('loading')}
          aria-live="polite"
        >
          <span className={`skeleton ${styles.skeletonCard}`} />
          <span className={`skeleton ${styles.skeletonCard}`} />
        </div>
      ) : null}

      <div ref={loaderRef} />
    </>
  )
}

export default WorkoutHistory
