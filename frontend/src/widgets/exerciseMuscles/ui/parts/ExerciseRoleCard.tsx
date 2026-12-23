import { getMuscleRoleStyle } from '@/entities/exercise/lib/muscleRoleStyles'
import type { ExerciseMuscle, MuscleGroup, MuscleRole } from '@/entities/exercise/model/types'

import styles from './ExerciseRoleCard.module.scss'

interface ExerciseRoleCardCopy {
  roles: Record<MuscleRole, string>
  groups: Record<MuscleGroup, string>
}

interface ExerciseRoleCardProps {
  role: MuscleRole
  muscles: ExerciseMuscle[]
  count: number
  copy: ExerciseRoleCardCopy
}

const ExerciseRoleCard = ({ role, muscles, count, copy }: ExerciseRoleCardProps) => (
  <section
    className={styles.card}
    style={getMuscleRoleStyle(role)}
    aria-labelledby={`exercise-role-list-${role}`}
  >
    <header className={styles.head}>
      <span className={styles.roleDot} aria-hidden="true" />
      <h3 id={`exercise-role-list-${role}`} className={styles.title}>
        {copy.roles[role]}
      </h3>
      <span className={styles.count}>{count}</span>
    </header>

    <ul className={styles.list}>
      {muscles.map((muscle) => (
        <li className={styles.item} key={muscle.slug}>
          <span className={styles.name}>{muscle.name}</span>
          <span className={styles.group}>{copy.groups[muscle.group]}</span>
        </li>
      ))}
    </ul>
  </section>
)

export default ExerciseRoleCard
