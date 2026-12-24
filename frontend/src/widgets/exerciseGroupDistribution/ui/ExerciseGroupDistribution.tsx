import type { MuscleGroupStat } from '@/entities/exercise/model/muscleDistribution'
import type { MuscleGroup } from '@/entities/exercise/model/types'

import styles from './ExerciseGroupDistribution.module.scss'

interface ExerciseGroupDistributionCopy {
  groupDistribution: {
    title: string
    caption: string
  }
  groups: Record<MuscleGroup, string>
}

interface ExerciseGroupDistributionProps {
  stats: MuscleGroupStat[]
  formatCount: (count: number) => string
  copy: ExerciseGroupDistributionCopy
}

const ExerciseGroupDistribution = ({
  stats,
  formatCount,
  copy,
}: ExerciseGroupDistributionProps) => (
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
            <span className={styles.meta}>{formatCount(count)}</span>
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
