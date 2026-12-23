'use client'

import { useTranslations } from 'next-intl'

import { ExerciseCard } from '@/entities/exercise'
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
      {data.map((exercise) => (
        <li key={exercise.slug}>
          <ExerciseCard exercise={exercise} />
        </li>
      ))}
    </ul>
  )
}

export default ExercisesList
