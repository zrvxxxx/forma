import { Container, Header } from '@/shared/ui'
import WorkoutHistory from '@/widgets/workoutHistory'

const WorkoutHistoryPage = () => {
  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container>
        <Header title="History" href='/' />

        <WorkoutHistory />
      </Container>
    </main>
  )
}

export default WorkoutHistoryPage
