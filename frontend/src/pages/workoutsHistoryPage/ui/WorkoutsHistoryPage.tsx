import Container from '@/shared/ui/container'
import Header from '@/shared/ui/header'
import WorkoutHistory from '@/widgets/workoutHistory'
import WorkoutInfoModal from '@/widgets/workoutInfoModal'

const WorkoutsHistoryPage = () => {
  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container>
        <Header title="History" />

        <WorkoutHistory />
      </Container>

      <WorkoutInfoModal />
    </main>
  )
}

export default WorkoutsHistoryPage
