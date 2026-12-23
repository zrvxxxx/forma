'use client'

import { useLocale } from 'next-intl'

import {
  getMuscleGroupDistribution,
  getMuscleRoleDistribution,
} from '@/entities/exercise/model/muscleDistribution'
import useExerciseQuery from '@/entities/exercise/model/useExerciseQuery'
import type { Locale } from '@/shared/config/i18n/config'
import { Container, Empty, ExerciseMedia, Header, LoadingSpinner } from '@/shared/ui'
import ExerciseGroupDistribution from '@/widgets/exerciseGroupDistribution'
import ExerciseMuscles from '@/widgets/exerciseMuscles'
import ExerciseOverview from '@/widgets/exerciseOverview'
import ExerciseRoleDistribution from '@/widgets/exerciseRoleDistribution'

import {
  formatMuscleCount,
  getExerciseDetails,
  getExercisePageCopy,
} from '../model/exercisePageData'

import styles from './ExercisePage.module.scss'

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
            <ExerciseGroupDistribution
              stats={groupStats}
              formatCount={(count) => formatMuscleCount(count, locale)}
              copy={copy}
            />
            <ExerciseRoleDistribution stats={roleStats} totalMuscles={totalMuscles} copy={copy} />
          </div>

          <ExerciseMuscles
            roleStats={roleStats}
            totalCountLabel={formatMuscleCount(totalMuscles, locale)}
            copy={copy}
          />

          <ExerciseMedia media={copy.media} videoUrl={exercise.videoUrl} />
        </article>
      </Container>
    </main>
  )
}

export default ExercisePage
