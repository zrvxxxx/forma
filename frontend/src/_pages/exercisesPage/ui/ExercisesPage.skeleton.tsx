import { Container, HeaderSkeleton } from '@/shared/ui'
import { ExercisesListSkeleton } from '@/widgets/exercisesList'

interface ExercisesPageSkeletonProps {
  label?: string
}

const ExercisesPageSkeleton = ({ label }: ExercisesPageSkeletonProps) => (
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
        <ExercisesListSkeleton />
      </div>
    </Container>
  </main>
)

export default ExercisesPageSkeleton
