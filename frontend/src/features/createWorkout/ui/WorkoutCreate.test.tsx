import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import WorkoutCreate from './WorkoutCreate'

vi.mock('../../../entities/exercise/model/useExercisesQuery', () => ({
  default: vi.fn(() => ({
    data: [
      { slug: 'Bench Press', name: 'Bench Press' },
      { slug: 'Deadlift', name: 'Deadlift' },
    ],
  })),
}))

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
})

const renderWorkoutCreate = () => {
  const utils = render(
    <QueryClientProvider client={queryClient}>
      <WorkoutCreate />
    </QueryClientProvider>,
  )
  return utils
}

type User = ReturnType<typeof userEvent.setup>

const addExercise = async (user: User, name: string, options: { customRest?: boolean } = {}) => {
  await user.click(screen.getByRole('button', { name: 'Add exercise' }))

  const dialog = screen.getByRole('dialog')
  await user.click(within(dialog).getByRole('combobox'))
  await user.click(within(dialog).getByRole('option', { name }))

  if (options.customRest) {
    await user.click(within(dialog).getByRole('switch', { name: 'Custom rest after each set' }))
  }

  await user.click(within(dialog).getByRole('button', { name: 'Add exercise' }))
}

const getRegion = (name: string) => screen.getByRole('region', { name })

const getExerciseHeader = (region: HTMLElement) => region.firstElementChild as HTMLElement

const getSetRow = (region: HTMLElement, setIndex = 0) => {
  const input = within(region).getAllByLabelText('New set, repetitions and weight')[setIndex]

  return input.parentElement as HTMLElement
}

describe('WorkoutCreate', () => {
  it('renders the empty state with add exercise and create workout controls', () => {
    renderWorkoutCreate()

    expect(screen.queryByRole('region')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add exercise' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Create workout' })).toBeInTheDocument()
  })

  it('adds a base exercise with a default empty set and exercise rest time', async () => {
    const user = userEvent.setup()
    renderWorkoutCreate()

    await addExercise(user, 'Bench Press')

    const region = getRegion('Bench Press')
    expect(
      within(region).getByRole('heading', { level: 2, name: 'Bench Press' }),
    ).toBeInTheDocument()
    expect(within(region).getByLabelText('New set, repetitions and weight')).toBeInTheDocument()
    expect(within(region).getByRole('button', { name: /rest/i })).toHaveTextContent('03:00')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('adds another set to the exercise', async () => {
    const user = userEvent.setup()
    renderWorkoutCreate()

    await addExercise(user, 'Bench Press')
    const region = getRegion('Bench Press')
    await user.click(within(region).getByRole('button', { name: 'Add Set' }))

    expect(within(region).getAllByLabelText('New set, repetitions and weight')).toHaveLength(2)
  })

  it('confirms a set and switches it to the parsed view', async () => {
    const user = userEvent.setup()
    renderWorkoutCreate()

    await addExercise(user, 'Bench Press')
    const region = getRegion('Bench Press')
    await user.type(within(region).getByLabelText('New set, repetitions and weight'), '10!60')
    await user.click(within(getSetRow(region)).getByRole('button', { name: 'Confirm' }))

    expect(
      within(region).queryByLabelText('New set, repetitions and weight'),
    ).not.toBeInTheDocument()
    expect(within(region).getByText('10')).toBeInTheDocument()
    expect(within(region).getByText('repetitions')).toBeInTheDocument()
    expect(within(region).getByText('60')).toBeInTheDocument()
    expect(within(region).getByText('kg')).toBeInTheDocument()
    expect(within(region).getByRole('button', { name: 'Edit set' })).toBeInTheDocument()
  })

  it('deletes a single set while keeping the exercise', async () => {
    const user = userEvent.setup()
    renderWorkoutCreate()

    await addExercise(user, 'Bench Press')
    const region = getRegion('Bench Press')
    await user.click(within(region).getByRole('button', { name: 'Add Set' }))
    expect(within(region).getAllByLabelText('New set, repetitions and weight')).toHaveLength(2)

    await user.click(within(getSetRow(region)).getByRole('button', { name: 'Delete set' }))

    expect(within(region).getAllByLabelText('New set, repetitions and weight')).toHaveLength(1)
    expect(getRegion('Bench Press')).toBeInTheDocument()
  })

  it('deletes the whole exercise', async () => {
    const user = userEvent.setup()
    renderWorkoutCreate()

    await addExercise(user, 'Bench Press')
    const region = getRegion('Bench Press')
    await user.click(
      within(getExerciseHeader(region)).getByRole('button', { name: 'Delete exercise' }),
    )

    expect(screen.queryByRole('region', { name: 'Bench Press' })).not.toBeInTheDocument()
  })

  it('hides the add set control after the exercise is confirmed', async () => {
    const user = userEvent.setup()
    renderWorkoutCreate()

    await addExercise(user, 'Bench Press')
    const region = getRegion('Bench Press')
    await user.click(within(getExerciseHeader(region)).getByRole('button', { name: 'Confirm' }))

    expect(
      within(getExerciseHeader(region)).getByRole('button', { name: 'Edit set' }),
    ).toBeInTheDocument()
    expect(within(region).queryByRole('button', { name: 'Add Set' })).not.toBeInTheDocument()
  })

  it('updates the exercise rest time through the rest modal', async () => {
    const user = userEvent.setup()
    renderWorkoutCreate()

    await addExercise(user, 'Bench Press')
    const region = getRegion('Bench Press')
    await user.click(within(region).getByRole('button', { name: /rest/i }))

    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAccessibleName('Rest Time')
    expect(within(dialog).getByLabelText('Minutes')).toHaveValue('03')

    await user.clear(within(dialog).getByLabelText('Minutes'))
    await user.type(within(dialog).getByLabelText('Minutes'), '05')
    await user.click(within(dialog).getByRole('button', { name: 'Save' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(within(region).getByRole('button', { name: /rest/i })).toHaveTextContent('05:00')
  })

  it('adds a custom rest exercise with a per-set rest timer', async () => {
    const user = userEvent.setup()
    renderWorkoutCreate()

    await addExercise(user, 'Deadlift', { customRest: true })

    const region = getRegion('Deadlift')
    expect(within(region).getByText('Rest per set')).toBeInTheDocument()
    expect(within(region).getByText('Custom')).toBeInTheDocument()
    expect(within(region).queryByRole('button', { name: /rest/i })).not.toBeInTheDocument()
    expect(within(region).getByRole('button', { name: '03:00' })).toBeInTheDocument()
  })

  it('updates a set rest time through the set rest timer modal', async () => {
    const user = userEvent.setup()
    renderWorkoutCreate()

    await addExercise(user, 'Deadlift', { customRest: true })
    const region = getRegion('Deadlift')
    await user.click(within(region).getByRole('button', { name: '03:00' }))

    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByLabelText('Minutes')).toHaveValue('03')

    await user.clear(within(dialog).getByLabelText('Minutes'))
    await user.type(within(dialog).getByLabelText('Minutes'), '02')
    await user.click(within(dialog).getByRole('button', { name: 'Save' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(within(region).getByRole('button', { name: '02:00' })).toBeInTheDocument()
  })
})
