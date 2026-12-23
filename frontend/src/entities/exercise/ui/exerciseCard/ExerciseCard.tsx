import Link from 'next/link'

import type { ExerciseCardProps } from '../../model/types'

import styles from './ExerciseCard.module.scss'

const ExerciseCard = ({ exercise }: ExerciseCardProps) => (
  <Link href={`/exercises/${exercise.slug}`} className={`spotlight-card ${styles.card}`}>
    <span className={styles.name}>{exercise.name}</span>
    <svg
      className={styles.chevron}
      viewBox="0 0 24 24"
      width={18}
      height={18}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  </Link>
)

export default ExerciseCard
