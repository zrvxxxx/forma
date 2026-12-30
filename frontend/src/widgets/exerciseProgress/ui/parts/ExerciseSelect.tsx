'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'

import { filterExercises } from '@/entities/exercise/lib/filterExercises'
import { LoadingSpinner, SearchInput } from '@/shared/ui'

import useMyExercisesQuery from '../../model/useMyExercisesQuery'

import styles from './ExerciseSelect.module.scss'

interface ExerciseSelectProps {
  value: string
  onChange: (value: string) => void
}

const ExerciseSelect = ({ value, onChange }: ExerciseSelectProps) => {
  const t = useTranslations('statistics')
  const commonT = useTranslations('common')

  const [query, setQuery] = useState('')

  const { data, isPending } = useMyExercisesQuery()

  const header = (
    <div className={styles.header}>
      <div>
        <h2 className={styles.title}>{t('exercise.title')}</h2>
        <p className={styles.caption}>{t('exercise.caption')}</p>
      </div>

      {data ? (
        <span className={styles.badge}>{t('exercise.libraryCount', { count: data.length })}</span>
      ) : null}
    </div>
  )

  if (isPending) {
    return (
      <section className={styles.card}>
        {header}

        <div className={styles.loading} role="status" aria-live="polite">
          <LoadingSpinner size={24} />
          <p className={styles.loadingText}>{t('exercise.loadingText')}</p>
        </div>
      </section>
    )
  }

  if (!data) {
    return null
  }

  const filteredExercises = filterExercises(data, query)
  const selectedExercise = data.find((exercise) => exercise.slug === value)
  const visibleExercises =
    selectedExercise && !filteredExercises.some((exercise) => exercise.slug === value)
      ? [selectedExercise, ...filteredExercises]
      : filteredExercises
  const isNothingFound = Boolean(query.trim()) && filteredExercises.length === 0

  return (
    <section className={styles.card}>
      {header}

      <div className={styles.search}>
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder={commonT('searchExercises')}
          clearLabel={commonT('clearSearch')}
        />
      </div>

      <div className={styles.selectWrapper}>
        <select
          className={styles.select}
          value={value}
          aria-label={t('exercise.ariaLabel')}
          onChange={(event) => {
            onChange(event.target.value)
            setQuery('')
          }}
        >
          <option value="">{t('exercise.notSelected')}</option>
          {visibleExercises.map((exercise) => (
            <option key={exercise.slug} value={exercise.slug}>
              {exercise.name}
            </option>
          ))}
        </select>

        <span className={styles.chevron} aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            width={16}
            height={16}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </div>

      {isNothingFound ? (
        <p className={styles.noResults} role="status">
          {commonT('noSearchResults')}
        </p>
      ) : null}
    </section>
  )
}

export default ExerciseSelect
