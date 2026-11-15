import WorkoutCreate from '@/features/createWorkout'
import { Container, Header } from '@/shared/ui'

const WorkoutCreatePage = () => {
  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container width="640px">
        <Header title="New Workout" href='/' />

        <WorkoutCreate />
      </Container>
    </main>
  )
}

export default WorkoutCreatePage
