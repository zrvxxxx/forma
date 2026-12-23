import type { MuscleRoleStat } from '../../model/muscleDistribution'
import type { ExercisePageCopy } from '../../model/types'
import { getMuscleRoleStyle, MUSCLE_ROLE_COLORS } from '../muscleRoleStyles'

import styles from './ExerciseRoleDistribution.module.scss'

interface ExerciseRoleDistributionProps {
  stats: MuscleRoleStat[]
  totalMuscles: number
  copy: Pick<ExercisePageCopy, 'roleDistribution' | 'roles'>
}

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

const ExerciseRoleDistribution = ({ stats, totalMuscles, copy }: ExerciseRoleDistributionProps) => (
  <section className={styles.card} aria-labelledby="exercise-role-distribution-title">
    <header className={styles.header}>
      <h2 id="exercise-role-distribution-title" className={styles.title}>
        {copy.roleDistribution.title}
      </h2>
      <p className={styles.caption}>{copy.roleDistribution.caption}</p>
    </header>

    <div className={styles.chart}>
      <div
        className={styles.donut}
        style={{ background: getRoleChartBackground(stats) }}
        role="img"
        aria-label={copy.roleDistribution.chartLabel}
      >
        <div className={styles.donutHole}>
          <span className={styles.donutTotal}>{totalMuscles}</span>
          <span className={styles.donutLabel}>{copy.roleDistribution.totalLabel}</span>
        </div>
      </div>

      <ul className={styles.legend}>
        {stats.map(({ role, count, percent }) => (
          <li className={styles.legendItem} key={role} style={getMuscleRoleStyle(role)}>
            <span className={styles.roleDot} aria-hidden="true" />
            <span className={styles.legendName}>{copy.roles[role]}</span>
            <span className={styles.legendCount}>{count}</span>
            <span className={styles.legendPercent}>{percent}%</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export default ExerciseRoleDistribution
