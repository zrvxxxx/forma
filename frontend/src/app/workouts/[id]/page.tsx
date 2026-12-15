import WorkoutInfoPage from '@/_pages/workoutInfoPage/ui/WorkoutInfoPage'

export default async function WorkoutInfoRoute({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  return <WorkoutInfoPage id={id} />
}
