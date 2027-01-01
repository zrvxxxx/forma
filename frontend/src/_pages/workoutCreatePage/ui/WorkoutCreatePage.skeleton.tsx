import { WorkoutCreateSkeleton } from '@/features/createWorkout'
import { Container, HeaderSkeleton } from '@/shared/ui'

interface WorkoutCreatePageSkeletonProps {
  label?: string
}

const WorkoutCreatePageSkeleton = ({ label }: WorkoutCreatePageSkeletonProps) => (
  <main className="app-viewport">
    <div className="ambient-glow" aria-hidden="true" />
    <Container width="640px">
      <div
        role={label ? 'status' : undefined}
        aria-label={label}
        aria-live={label ? 'polite' : undefined}
        aria-hidden={label ? undefined : true}
      >
        <HeaderSkeleton />
        <WorkoutCreateSkeleton />
      </div>
    </Container>
  </main>
)

export default WorkoutCreatePageSkeleton
