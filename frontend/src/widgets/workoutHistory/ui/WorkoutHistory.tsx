'use client'

import { useEffect, useRef } from 'react'

import WorkoutCard from '@/entities/workout'

import useWorkoutsQuery from '../model/useWorkoutsQuery'

import styles from './WorkoutHistory.module.scss'

const WorkoutHistory = () => {
  const loaderRef = useRef(null)

  const { data, fetchNextPage, hasNextPage } = useWorkoutsQuery()

  const renderWorkouts = () => {
    console.log(data)
    const workouts = data?.pages.flat()
    if (!workouts) {
      return null
    }

    return workouts.map((workout) => {
      return <WorkoutCard workout={workout} key={workout.id} />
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
      <section className={styles.month} aria-labelledby="month-september">
        <h2 id="month-september" className={styles.monthTitle}>
          September 2026
        </h2>

        <ul className={styles.list}>
          <li>{renderWorkouts()}</li>

          <li>
            <button type="button" className={`spotlight-card ${styles.workout}`}>
              <span className={styles.workoutText}>
                <span className={styles.workoutDate}>Wed, Sep 10</span>
                <span className={styles.workoutName}>Pull Day</span>
                <span className={styles.workoutMeta}>
                  3 Exercises <span aria-hidden="true">·</span> 15 Sets
                  <span aria-hidden="true">·</span> 38 min
                </span>
              </span>
              <svg
                className={styles.workoutChevron}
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
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </li>

          <li>
            <button type="button" className={`spotlight-card ${styles.workout}`}>
              <span className={styles.workoutText}>
                <span className={styles.workoutDate}>Mon, Sep 8</span>
                <span className={styles.workoutName}>Legs</span>
                <span className={styles.workoutMeta}>
                  4 Exercises <span aria-hidden="true">·</span> 18 Sets
                  <span aria-hidden="true">·</span> 52 min
                </span>
              </span>
              <svg
                className={styles.workoutChevron}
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
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </li>
        </ul>
      </section>

      <section className={styles.month} aria-labelledby="month-august">
        <h2 id="month-august" className={styles.monthTitle}>
          August 2026
        </h2>

        <ul className={styles.list}>
          <li>
            <button type="button" className={`spotlight-card ${styles.workout}`}>
              <span className={styles.workoutText}>
                <span className={styles.workoutDate}>Sat, Aug 30</span>
                <span className={styles.workoutName}>Full Body</span>
                <span className={styles.workoutMeta}>
                  5 Exercises <span aria-hidden="true">·</span> 20 Sets
                  <span aria-hidden="true">·</span> 55 min
                </span>
              </span>
              <svg
                className={styles.workoutChevron}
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
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </li>

          <li>
            <button type="button" className={`spotlight-card ${styles.workout}`}>
              <span className={styles.workoutText}>
                <span className={styles.workoutDate}>Thu, Aug 28</span>
                <span className={styles.workoutName}>Push Day</span>
                <span className={styles.workoutMeta}>
                  3 Exercises <span aria-hidden="true">·</span> 12 Sets
                  <span aria-hidden="true">·</span> 33 min
                </span>
              </span>
              <svg
                className={styles.workoutChevron}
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
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </li>
        </ul>
      </section>
      <div ref={loaderRef} />
    </>
  )
}

export default WorkoutHistory
