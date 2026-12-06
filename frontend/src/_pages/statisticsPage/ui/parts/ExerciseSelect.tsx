import { MOCK_EXERCISE_TYPES, type ExerciseSlug } from '../../model/mockData'

import styles from './ExerciseSelect.module.scss'

interface ExerciseSelectProps {
  value: ExerciseSlug | ''
  onChange: (value: ExerciseSlug | '') => void
}

const ExerciseSelect = ({ value, onChange }: ExerciseSelectProps) => {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Упражнение</h2>
          <p className={styles.caption}>Выберите упражнение, чтобы увидеть динамику.</p>
        </div>

        <span className={styles.badge}>{MOCK_EXERCISE_TYPES.length} в библиотеке</span>
      </div>

      <div className={styles.selectWrapper}>
        <select
          className={styles.select}
          value={value}
          aria-label="Выбор упражнения"
          onChange={(event) => onChange(event.target.value as ExerciseSlug | '')}
        >
          <option value="">Не выбрано</option>
          {MOCK_EXERCISE_TYPES.map((exercise) => (
            <option key={exercise.slug} value={exercise.slug}>
              {exercise.nameRu}
            </option>
          ))}
        </select>

        <span className={styles.chevron} aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            width={16}
            height={16}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </div>
    </section>
  )
}

export default ExerciseSelect
