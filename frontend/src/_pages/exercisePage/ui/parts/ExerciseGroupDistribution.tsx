import type { Locale } from '@/shared/config/i18n/config'

import { formatMuscleCount } from '../../model/exercisePageData'
import type { MuscleGroupStat } from '../../model/muscleDistribution'
import type { ExercisePageCopy } from '../../model/types'

import styles from './ExerciseGroupDistribution.module.scss'

interface ExerciseGroupDistributionProps {
  stats: MuscleGroupStat[]
  locale: Locale
  copy: Pick<ExercisePageCopy, 'groupDistribution' | 'groups'>
}

const ExerciseGroupDistribution = ({ stats, locale, copy }: ExerciseGroupDistributionProps) => (
  <section className={styles.card} aria-labelledby="exercise-group-distribution-title">
    <header className={styles.header}>
      <h2 id="exercise-group-distribution-title" className={styles.title}>
        {copy.groupDistribution.title}
      </h2>
      <p className={styles.caption}>{copy.groupDistribution.caption}</p>
    </header>

    <ul className={styles.list}>
      {stats.map(({ group, count, percent }) => (
        <li className={styles.item} key={group}>
          <div className={styles.head}>
            <span className={styles.name}>{copy.groups[group]}</span>
            <span className={styles.meta}>{formatMuscleCount(count, locale)}</span>
            <span className={styles.percent}>{percent}%</span>
          </div>

          <div className={styles.track} aria-hidden="true">
            <span className={styles.fill} style={{ width: `${percent}%` }} />
          </div>
        </li>
      ))}
    </ul>
  </section>
)

export default ExerciseGroupDistribution
