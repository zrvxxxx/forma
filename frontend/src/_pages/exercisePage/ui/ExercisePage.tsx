'use client'

import { useLocale } from 'next-intl'
import type { CSSProperties } from 'react'

import type { MuscleRole } from '@/entities/exercise/model/types'
import useExerciseQuery from '@/entities/exercise/model/useExerciseQuery'
import type { Locale } from '@/shared/config/i18n/config'
import { Container, Empty, Header, LoadingSpinner } from '@/shared/ui'

import {
  formatMuscleCount,
  getExerciseDetails,
  getExercisePageCopy,
} from '../model/exercisePageData'
import { getMuscleGroupDistribution, getMuscleRoleDistribution } from '../model/muscleDistribution'
import type { MuscleRoleStat } from '../model/muscleDistribution'
import type { ExercisePageCopy } from '../model/types'

import styles from './ExercisePage.module.scss'

const MUSCLE_ROLE_COLORS: Record<MuscleRole, string> = {
  agonist: 'var(--color-accent)',
  synergist: 'var(--color-success)',
  stabilizer: '#60a5fa',
  antagonist: '#f59e0b',
}

const getRoleStyle = (role: MuscleRole) =>
  ({
    '--role-color': MUSCLE_ROLE_COLORS[role],
  }) as CSSProperties

const getRoleChartBackground = (stats: MuscleRoleStat[]) => {
  const total = stats.reduce((sum, stat) => sum + stat.count, 0)

  if (total === 0) {
    return undefined
  }

  let start = 0
  const segments = stats.map((stat, index) => {
    const end = index === stats.length - 1 ? 100 : start + (stat.count / total) * 100
    const segment = `${MUSCLE_ROLE_COLORS[stat.role]} ${start}% ${end}%`

    start = end

    return segment
  })

  return `conic-gradient(${segments.join(', ')})`
}

interface ExerciseMediaProps {
  media: ExercisePageCopy['media']
  videoUrl?: string
  videoPoster?: string
}

export const ExerciseMedia = ({ media, videoUrl, videoPoster }: ExerciseMediaProps) => (
  <section className={styles.videoCard} aria-labelledby="exercise-video-title">
    <h2 id="exercise-video-title" className="visually-hidden">
      {media.title}
    </h2>

    {videoUrl ? (
      <video
        className={styles.video}
        src={videoUrl}
        poster={videoPoster}
        controls
        playsInline
        preload="metadata"
        aria-label={media.playerLabel}
      >
        {media.unsupportedText}
      </video>
    ) : (
      <div className={styles.videoPlaceholder}>
        <span className={styles.playBadge} aria-hidden="true">
          <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor">
            <path d="M8 5.5v13a1 1 0 0 0 1.52.85l10.5-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5Z" />
          </svg>
        </span>
        <span className={styles.videoPlaceholderTitle}>{media.placeholderTitle}</span>
        <span className={styles.videoPlaceholderText}>{media.placeholderText}</span>
      </div>
    )}
  </section>
)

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
  const primaryGroup = groupStats[0].group
  const primaryMusclesCount = roleStats.find((stat) => stat.role === 'agonist')?.count ?? 0
  const roleChartBackground = getRoleChartBackground(roleStats)

  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container width="860px">
        <Header title={exercise.name} href="/exercises" />

        <article className={styles.exercise}>
          <section className={styles.overview} aria-labelledby="exercise-primary-group">
            <div className={styles.overviewMain}>
              <span className={styles.eyebrow}>{copy.overview.eyebrow}</span>
              <h2 id="exercise-primary-group" className={styles.primaryGroup}>
                {copy.groups[primaryGroup]}
              </h2>
              <p className={styles.primaryCaption}>{copy.overview.caption}</p>
            </div>

            <dl className={styles.metrics}>
              <div className={styles.metric}>
                <dt className={styles.metricLabel}>{copy.metrics.totalMuscles}</dt>
                <dd className={styles.metricValue}>{totalMuscles}</dd>
              </div>
              <div className={styles.metric}>
                <dt className={styles.metricLabel}>{copy.metrics.primaryMuscles}</dt>
                <dd className={styles.metricValue}>{primaryMusclesCount}</dd>
              </div>
              <div className={styles.metric}>
                <dt className={styles.metricLabel}>{copy.metrics.groups}</dt>
                <dd className={styles.metricValue}>{groupStats.length}</dd>
              </div>
            </dl>
          </section>

          <div className={styles.insights}>
            <section className={styles.card} aria-labelledby="exercise-group-distribution-title">
              <header className={styles.cardHeader}>
                <h2 id="exercise-group-distribution-title" className={styles.cardTitle}>
                  {copy.groupDistribution.title}
                </h2>
                <p className={styles.cardCaption}>{copy.groupDistribution.caption}</p>
              </header>

              <ul className={styles.groupList}>
                {groupStats.map(({ group, count, percent }) => (
                  <li className={styles.groupItem} key={group}>
                    <div className={styles.groupHead}>
                      <span className={styles.groupName}>{copy.groups[group]}</span>
                      <span className={styles.groupMeta}>{formatMuscleCount(count, locale)}</span>
                      <span className={styles.groupPercent}>{percent}%</span>
                    </div>

                    <div className={styles.groupTrack} aria-hidden="true">
                      <span className={styles.groupFill} style={{ width: `${percent}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section className={styles.card} aria-labelledby="exercise-role-distribution-title">
              <header className={styles.cardHeader}>
                <h2 id="exercise-role-distribution-title" className={styles.cardTitle}>
                  {copy.roleDistribution.title}
                </h2>
                <p className={styles.cardCaption}>{copy.roleDistribution.caption}</p>
              </header>

              <div className={styles.roleChart}>
                <div
                  className={styles.donut}
                  style={{ background: roleChartBackground }}
                  role="img"
                  aria-label={copy.roleDistribution.chartLabel}
                >
                  <div className={styles.donutHole}>
                    <span className={styles.donutTotal}>{totalMuscles}</span>
                    <span className={styles.donutLabel}>{copy.roleDistribution.totalLabel}</span>
                  </div>
                </div>

                <ul className={styles.roleLegend}>
                  {roleStats.map(({ role, count, percent }) => (
                    <li className={styles.roleLegendItem} key={role} style={getRoleStyle(role)}>
                      <span className={styles.roleDot} aria-hidden="true" />
                      <span className={styles.roleLegendName}>{copy.roles[role]}</span>
                      <span className={styles.roleLegendCount}>{count}</span>
                      <span className={styles.roleLegendPercent}>{percent}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          <section className={styles.musclesSection} aria-labelledby="exercise-muscles-title">
            <header className={styles.sectionHead}>
              <div>
                <h2 id="exercise-muscles-title" className={styles.sectionTitle}>
                  {copy.muscles.title}
                </h2>
                <p className={styles.sectionCaption}>{copy.muscles.caption}</p>
              </div>

              <span className={styles.countBadge}>{formatMuscleCount(totalMuscles, locale)}</span>
            </header>

            <div className={styles.roleGrid}>
              {roleStats.map(({ role, muscles, count }) => (
                <section
                  className={styles.muscleRoleCard}
                  key={role}
                  style={getRoleStyle(role)}
                  aria-labelledby={`exercise-role-list-${role}`}
                >
                  <header className={styles.roleListHead}>
                    <span className={styles.roleDot} aria-hidden="true" />
                    <h3 id={`exercise-role-list-${role}`} className={styles.roleListTitle}>
                      {copy.roles[role]}
                    </h3>
                    <span className={styles.roleListCount}>{count}</span>
                  </header>

                  <ul className={styles.muscleList}>
                    {muscles.map((muscle) => (
                      <li className={styles.muscleItem} key={muscle.slug}>
                        <span className={styles.muscleName}>{muscle.name}</span>
                        <span className={styles.muscleGroup}>{copy.groups[muscle.group]}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </section>

          <ExerciseMedia media={copy.media} videoUrl={exercise.videoUrl ?? undefined} />
        </article>
      </Container>
    </main>
  )
}

export default ExercisePage
