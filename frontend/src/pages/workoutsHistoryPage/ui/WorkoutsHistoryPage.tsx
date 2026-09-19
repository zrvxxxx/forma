import WorkoutHistory from '@/widgets/workoutHistory'
import WorkoutInfoModal from '@/widgets/workoutInfoModal'

import styles from './WorkoutsHistoryPage.module.scss'

const WorkoutsHistoryPage = () => {
  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <div className={styles.container}>
        <header className={styles.header}>
          <button type="button" className={styles.iconButton} aria-label="Back">
            <svg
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
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
          </button>
          <h1 className={styles.title}>History</h1>
        </header>

        <WorkoutHistory />
      </div>

      <WorkoutInfoModal />
    </main>
  )
}

export default WorkoutsHistoryPage
