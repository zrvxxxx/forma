'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'

import { ExerciseCard } from '@/entities/exercise'
import { filterExercises } from '@/entities/exercise/lib/filterExercises'
import useExercisesQuery from '@/entities/exercise/model/useExercisesQuery'
import { Empty, LoadingSpinner, SearchInput } from '@/shared/ui'

import styles from './ExercisesList.module.scss'

const ExercisesList = () => {
  const t = useTranslations('common')
  const [query, setQuery] = useState('')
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

  const filteredExercises = filterExercises(data, query)
  const isNothingFound = Boolean(query.trim()) && filteredExercises.length === 0

  return (
    <>
      <div className={styles.search}>
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder={t('searchExercises')}
          clearLabel={t('clearSearch')}
        />
      </div>

      {isNothingFound ? (
        <Empty text={t('noSearchResults')} />
      ) : (
        <ul className={styles.list}>
          {filteredExercises.map((exercise) => (
            <li key={exercise.slug}>
              <ExerciseCard exercise={exercise} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default ExercisesList
