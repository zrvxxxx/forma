import Container from '@/shared/ui/container'
import Header from '@/shared/ui/header'
import WorkoutCreate from '@/widgets/workoutCreate/ui/WorkoutCreate'

const WorkoutCreatePage = () => {
  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container width="640px">
        <Header title="New Workout" />

        <WorkoutCreate />
      </Container>
    </main>
  )
}

export default WorkoutCreatePage
