import type { MuscleRoleStat } from '@/entities/exercise/model/muscleDistribution'
import type { MuscleGroup, MuscleRole } from '@/entities/exercise/model/types'

import styles from './ExerciseMuscles.module.scss'
import ExerciseRoleCard from './parts/ExerciseRoleCard'

interface ExerciseMusclesCopy {
  muscles: {
    title: string
    caption: string
  }
  roles: Record<MuscleRole, string>
  groups: Record<MuscleGroup, string>
}

interface ExerciseMusclesProps {
  roleStats: MuscleRoleStat[]
  totalCountLabel: string
  copy: ExerciseMusclesCopy
}

const ExerciseMuscles = ({ roleStats, totalCountLabel, copy }: ExerciseMusclesProps) => (
  <section className={styles.section} aria-labelledby="exercise-muscles-title">
    <header className={styles.head}>
      <div>
        <h2 id="exercise-muscles-title" className={styles.title}>
          {copy.muscles.title}
        </h2>
        <p className={styles.caption}>{copy.muscles.caption}</p>
      </div>

      <span className={styles.badge}>{totalCountLabel}</span>
    </header>

    <div className={styles.grid}>
      {roleStats.map(({ role, muscles, count }) => (
        <ExerciseRoleCard key={role} role={role} muscles={muscles} count={count} copy={copy} />
      ))}
    </div>
  </section>
)

export default ExerciseMuscles
