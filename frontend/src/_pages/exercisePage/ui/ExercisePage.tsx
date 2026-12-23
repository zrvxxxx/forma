'use client'

import { useLocale } from 'next-intl'

import useExerciseQuery from '@/entities/exercise/model/useExerciseQuery'
import type { Locale } from '@/shared/config/i18n/config'
import { Container, Empty, Header, LoadingSpinner } from '@/shared/ui'

import { getExerciseDetails, getExercisePageCopy } from '../model/exercisePageData'
import { getMuscleGroupDistribution, getMuscleRoleDistribution } from '../model/muscleDistribution'

import styles from './ExercisePage.module.scss'
import ExerciseGroupDistribution from './parts/ExerciseGroupDistribution'
import ExerciseMedia from './parts/ExerciseMedia'
import ExerciseMuscles from './parts/ExerciseMuscles'
import ExerciseOverview from './parts/ExerciseOverview'
import ExerciseRoleDistribution from './parts/ExerciseRoleDistribution'

const ExercisePage = () => {
  const locale = useLocale() as Locale
  const copy = getExercisePageCopy(locale)
  const { data, isPending } = useExerciseQuery()
  const exercise = data ? getExerciseDetails(data) : null

  if (isPending || !exercise) {
    return (
      <main className="app-viewport">
        <div className="ambient-glow" aria-hidden="true" />
        <Container width="860px">
          <Header title={copy.pageTitle} href="/exercises" />

          {isPending ? (
            <div className={styles.state} role="status" aria-label={copy.loadingLabel}>
              <LoadingSpinner />
            </div>
          ) : (
            <Empty text={copy.notFound} />
          )}
        </Container>
      </main>
    )
  }

  const groupStats = getMuscleGroupDistribution(exercise.muscles)
  const roleStats = getMuscleRoleDistribution(exercise.muscles)
  const totalMuscles = exercise.muscles.length
  const primaryMusclesCount = roleStats.find((stat) => stat.role === 'agonist')?.count ?? 0

  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container width="860px">
        <Header title={exercise.name} href="/exercises" />

        <article className={styles.exercise}>
          <ExerciseOverview
            primaryGroup={groupStats[0].group}
            totalMuscles={totalMuscles}
            primaryMusclesCount={primaryMusclesCount}
            groupsCount={groupStats.length}
            copy={copy}
          />

          <div className={styles.insights}>
            <ExerciseGroupDistribution stats={groupStats} locale={locale} copy={copy} />
            <ExerciseRoleDistribution stats={roleStats} totalMuscles={totalMuscles} copy={copy} />
          </div>

          <ExerciseMuscles
            roleStats={roleStats}
            totalMuscles={totalMuscles}
            locale={locale}
            copy={copy}
          />

          <ExerciseMedia media={copy.media} videoUrl={exercise.videoUrl} />
        </article>
      </Container>
    </main>
  )
}

export default ExercisePage
