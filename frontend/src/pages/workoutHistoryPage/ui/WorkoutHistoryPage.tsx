import { Container, Header } from '@/shared/ui'
import WorkoutHistory from '@/widgets/workoutHistory'
import WorkoutInfoModal from '@/widgets/workoutInfoModal'

const WorkoutHistoryPage = () => {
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

export default WorkoutHistoryPage
