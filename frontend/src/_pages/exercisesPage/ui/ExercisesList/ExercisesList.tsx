'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'

import useExercisesQuery from '@/entities/exercise/model/useExercisesQuery'
import { Empty, LoadingSpinner } from '@/shared/ui'

import styles from './ExercisesList.module.scss'

const ExercisesList = () => {
  const t = useTranslations('common')
  const { data, isPending } = useExercisesQuery()

  if (isPending) {
    return (
      <div className={styles.loading} role="status" aria-label={t('exercises')}>
        <LoadingSpinner />
      </div>
    )
  }

  if (!data?.length) {
    return <Empty text={t('createYourFirstExercise')} />
  }

  return (
    <ul className={styles.list}>
      {data.map((exercise) => {
        return (
          <li key={exercise.slug}>
            <Link href={`/exercises/${exercise.slug}`} className={`spotlight-card ${styles.card}`}>
              <span className={styles.name}>{exercise.name}</span>
              <svg
                className={styles.chevron}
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
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export default ExercisesList
