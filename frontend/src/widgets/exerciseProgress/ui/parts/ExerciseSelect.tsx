'use client'

import { useTranslations } from 'next-intl'

import { SearchableSelect } from '@/shared/ui'

import useMyExercisesQuery from '../../model/useMyExercisesQuery'

import styles from './ExerciseSelect.module.scss'
import ExerciseSelectSkeleton from './ExerciseSelect.skeleton'

interface ExerciseSelectProps {
  value: string
  onChange: (value: string) => void
}

const ExerciseSelect = ({ value, onChange }: ExerciseSelectProps) => {
  const t = useTranslations('statistics')
  const commonT = useTranslations('common')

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
    return <ExerciseSelectSkeleton label={t('exercise.loadingText')} />
  }

  if (!data) {
    return null
  }

  const options = [
    { value: '', label: t('exercise.notSelected') },
    ...data.map((exercise) => ({ value: exercise.slug, label: exercise.name })),
  ]

  return (
    <section className={styles.card}>
      {header}

      <div className={styles.selectWrapper}>
        <SearchableSelect
          options={options}
          value={value}
          onChange={onChange}
          placeholder={t('exercise.notSelected')}
          searchPlaceholder={commonT('searchExercises')}
          clearSearchLabel={commonT('clearSearch')}
          emptyText={commonT('noSearchResults')}
          ariaLabel={t('exercise.ariaLabel')}
        />
      </div>
    </section>
  )
}

export default ExerciseSelect
