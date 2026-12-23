import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/_pages/homePage', () => ({ default: () => <div>HomePage</div> }))
vi.mock('@/_pages/notFound', () => ({ default: () => <div>NotFound</div> }))
vi.mock('@/_pages/exercisesPage', () => ({ default: () => <div>ExercisesPage</div> }))
vi.mock('@/_pages/exercisePage', () => ({ default: () => <div>ExercisePage</div> }))
vi.mock('@/_pages/statisticsPage', () => ({ default: () => <div>StatisticsPage</div> }))
vi.mock('@/_pages/settingsPage', () => ({ default: () => <div>SettingsPage</div> }))
vi.mock('@/_pages/signInPage', () => ({ default: () => <div>SignInPage</div> }))
vi.mock('@/_pages/signUpPage', () => ({ default: () => <div>SignUpPage</div> }))
vi.mock('@/_pages/workoutCreatePage', () => ({ default: () => <div>WorkoutCreatePage</div> }))
vi.mock('@/_pages/workoutHistoryPage', () => ({ default: () => <div>WorkoutHistoryPage</div> }))
vi.mock('@/_pages/workoutInfoPage/ui/WorkoutInfoPage', () => ({
  default: ({ id }: { id: string }) => <div>WorkoutInfoPage {id}</div>,
}))

import SignInRoute from './(auth)/sign-in/page'
import SignUpRoute from './(auth)/sign-up/page'
import ExerciseRoute from './exercises/[slug]/page'
import ExercisesRoute from './exercises/page'
import NotFoundRoute from './not-found'
import HomeRoute from './page'
import SettingsRoute from './settings/page'
import StatisticsRoute from './statistics/page'
import WorkoutInfoRoute from './workouts/[id]/page'
import NewWorkoutRoute from './workouts/new/page'
import WorkoutsRoute from './workouts/page'

const routes = [
  ['home', HomeRoute, 'HomePage'],
  ['not found', NotFoundRoute, 'NotFound'],
  ['exercises', ExercisesRoute, 'ExercisesPage'],
  ['exercise', ExerciseRoute, 'ExercisePage'],
  ['statistics', StatisticsRoute, 'StatisticsPage'],
  ['settings', SettingsRoute, 'SettingsPage'],
  ['sign in', SignInRoute, 'SignInPage'],
  ['sign up', SignUpRoute, 'SignUpPage'],
  ['new workout', NewWorkoutRoute, 'WorkoutCreatePage'],
  ['workouts history', WorkoutsRoute, 'WorkoutHistoryPage'],
] as const

describe('app routes', () => {
  it.each(routes)('renders the %s page', (_, Route, content) => {
    render(<Route />)

    expect(screen.getByText(content)).toBeInTheDocument()
  })

  it('passes the dynamic workout id to the workout info page', async () => {
    const element = await WorkoutInfoRoute({
      params: Promise.resolve({ id: '11111111-1111-4111-8111-111111111111' }),
    })

    render(element)

    expect(
      screen.getByText('WorkoutInfoPage 11111111-1111-4111-8111-111111111111'),
    ).toBeInTheDocument()
  })
})
