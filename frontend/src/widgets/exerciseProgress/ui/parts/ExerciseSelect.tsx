'use client'

import { useTranslations } from 'next-intl'

import { type ExerciseSlug } from '@/_pages/statisticsPage/model/mockData'

import useMyExercisesQuery from '../../model/useMyExercisesQuery'

import styles from './ExerciseSelect.module.scss'

interface ExerciseSelectProps {
  value: ExerciseSlug | ''
  onChange: (value: ExerciseSlug | '') => void
}

const ExerciseSelect = ({ value, onChange }: ExerciseSelectProps) => {
  const t = useTranslations('statistics')

  const { data } = useMyExercisesQuery()

  if (!data) {return null}

  console.log(data)

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>{t('exercise.title')}</h2>
          <p className={styles.caption}>{t('exercise.caption')}</p>
        </div>

        <span className={styles.badge}>
          {t('exercise.libraryCount', { count: data.length })}
        </span>
      </div>

      <div className={styles.selectWrapper}>
        <select
          className={styles.select}
          value={value}
          aria-label={t('exercise.ariaLabel')}
          onChange={(event) => onChange(event.target.value as ExerciseSlug | '')}
        >
          <option value="">{t('exercise.notSelected')}</option>
          {data.map((exercise) => (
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
    </section>
  )
}

export default ExerciseSelect
