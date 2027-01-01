import { Container, HeaderSkeleton } from '@/shared/ui'
import { WorkoutHistorySkeleton } from '@/widgets/workoutHistory'

interface WorkoutHistoryPageSkeletonProps {
  label?: string
}

const WorkoutHistoryPageSkeleton = ({ label }: WorkoutHistoryPageSkeletonProps) => (
  <main className="app-viewport">
    <div className="ambient-glow" aria-hidden="true" />
    <Container>
      <div
        role={label ? 'status' : undefined}
        aria-label={label}
        aria-live={label ? 'polite' : undefined}
        aria-hidden={label ? undefined : true}
      >
        <HeaderSkeleton />
        <WorkoutHistorySkeleton />
      </div>
    </Container>
  </main>
)

export default WorkoutHistoryPageSkeleton
