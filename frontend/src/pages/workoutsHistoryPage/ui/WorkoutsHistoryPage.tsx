import Header from '@/shared/ui/header'
import WorkoutHistory from '@/widgets/workoutHistory'
import WorkoutInfoModal from '@/widgets/workoutInfoModal'

import styles from './WorkoutsHistoryPage.module.scss'

const WorkoutsHistoryPage = () => {
  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <div className={styles.container}>
        <Header title="History" />

        <WorkoutHistory />
      </div>

      <WorkoutInfoModal />
    </main>
  )
}

export default WorkoutsHistoryPage
