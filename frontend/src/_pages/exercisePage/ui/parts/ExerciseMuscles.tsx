import type { Locale } from '@/shared/config/i18n/config'

import { formatMuscleCount } from '../../model/exercisePageData'
import type { MuscleRoleStat } from '../../model/muscleDistribution'
import type { ExercisePageCopy } from '../../model/types'

import styles from './ExerciseMuscles.module.scss'
import ExerciseRoleCard from './ExerciseRoleCard'

interface ExerciseMusclesProps {
  roleStats: MuscleRoleStat[]
  totalMuscles: number
  locale: Locale
  copy: Pick<ExercisePageCopy, 'muscles' | 'roles' | 'groups'>
}

const ExerciseMuscles = ({ roleStats, totalMuscles, locale, copy }: ExerciseMusclesProps) => (
  <section className={styles.section} aria-labelledby="exercise-muscles-title">
    <header className={styles.head}>
      <div>
        <h2 id="exercise-muscles-title" className={styles.title}>
          {copy.muscles.title}
        </h2>
        <p className={styles.caption}>{copy.muscles.caption}</p>
      </div>

      <span className={styles.badge}>{formatMuscleCount(totalMuscles, locale)}</span>
    </header>

    <div className={styles.grid}>
      {roleStats.map(({ role, muscles, count }) => (
        <ExerciseRoleCard key={role} role={role} muscles={muscles} count={count} copy={copy} />
      ))}
    </div>
  </section>
)

export default ExerciseMuscles
