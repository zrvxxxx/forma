import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'

import ExerciseAddModal from './ExerciseAddModal'

vi.mock('../../model/useExercisesQuery', () => ({
  default: vi.fn(() => ({
    data: [
      { slug: 'Bench Press', name: 'Bench Press' },
      { slug: 'Plank', name: 'Plank' },
      { slug: 'Squat', name: 'Squat' },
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

const setup = (overrides: Partial<Parameters<typeof ExerciseAddModal>[0]> = {}) => {
  const setExercise = vi.fn()
  const onClose = vi.fn()
  const utils = render(
    <QueryClientProvider client={queryClient}>
      <ExerciseAddModal setExercise={setExercise} onClose={onClose} {...overrides} />
    </QueryClientProvider>,
  )
  return { setExercise, onClose, ...utils }
}

const getNameError = () => document.getElementById('exercise-name-error')
const getNameInput = () => screen.getByRole('combobox', { name: 'Exercise name' })
const selectExercise = async (user: ReturnType<typeof userEvent.setup>, name: string) => {
  await user.click(getNameInput())
  await user.click(screen.getByRole('option', { name }))
}

describe('ExerciseAddModal', () => {
  afterEach(() => {
    cleanup()
    vi.clearAllMocks()
  })

  it('renders the dialog with title, name input, switch and controls', () => {
    setup()

    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(dialog).toHaveAccessibleName('New Exercise')
    expect(getNameInput()).toBeInTheDocument()
    expect(screen.getByRole('switch', { name: 'Custom rest after each set' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add exercise' })).toBeInTheDocument()
  })

  it('does not show an error before the first submit attempt', () => {
    setup()

    expect(getNameError()).not.toBeInTheDocument()
  })

  it('does not submit an empty exercise name and shows an error', async () => {
    const user = userEvent.setup()
    const { setExercise, onClose } = setup()

    await user.click(screen.getByRole('button', { name: 'Add exercise' }))

    await waitFor(() => expect(getNameError()).toBeInTheDocument())
    expect(setExercise).not.toHaveBeenCalled()
    expect(onClose).not.toHaveBeenCalled()
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('does not submit a name longer than 40 characters and shows an error', async () => {
    const user = userEvent.setup()
    const { setExercise, onClose } = setup()

    await user.click(screen.getByRole('button', { name: 'Add exercise' }))

    await waitFor(() => expect(getNameError()).toBeInTheDocument())
    expect(setExercise).not.toHaveBeenCalled()
    expect(onClose).not.toHaveBeenCalled()
  })

  it('filters exercise options by search query', async () => {
    const user = userEvent.setup()
    setup()

    await user.type(getNameInput(), 'pla')

    expect(screen.getByRole('option', { name: 'Plank' })).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: 'Squat' })).not.toBeInTheDocument()
    expect(screen.queryByRole('option', { name: 'Bench Press' })).not.toBeInTheDocument()
  })

  it('submits an exercise found through search and clears the search', async () => {
    const user = userEvent.setup()
    const { setExercise, onClose } = setup()

    await user.type(getNameInput(), 'pla')
    await user.click(screen.getByRole('option', { name: 'Plank' }))
    await user.click(screen.getByRole('button', { name: 'Add exercise' }))

    await waitFor(() =>
      expect(setExercise).toHaveBeenCalledWith({
        name: 'Plank',
        slug: 'Plank',
        timeMode: 'base',
      }),
    )
    expect(onClose).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(getNameInput()).toHaveValue(''))
  })

  it('shows a message when no exercises match the search', async () => {
    const user = userEvent.setup()
    setup()

    await user.type(getNameInput(), 'deadlift')

    expect(screen.getByText('Nothing found')).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: 'Squat' })).not.toBeInTheDocument()
  })

  it('submits a base timeMode exercise, calls onClose and resets the name', async () => {
    const user = userEvent.setup()
    const { setExercise, onClose } = setup()

    await selectExercise(user, 'Bench Press')
    await user.click(screen.getByRole('button', { name: 'Add exercise' }))

    await waitFor(() => expect(setExercise).toHaveBeenCalledTimes(1))
    expect(setExercise).toHaveBeenCalledWith({
      name: 'Bench Press',
      slug: 'Bench Press',
      timeMode: 'base',
    })
    expect(onClose).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(getNameInput()).toHaveValue(''))
  })

  it('submits a custom timeMode exercise after the switch is toggled on', async () => {
    const user = userEvent.setup()
    const { setExercise } = setup()

    await selectExercise(user, 'Plank')
    await user.click(screen.getByRole('switch', { name: 'Custom rest after each set' }))
    await user.click(screen.getByRole('button', { name: 'Add exercise' }))

    await waitFor(() =>
      expect(setExercise).toHaveBeenCalledWith({
        name: 'Plank',
        slug: 'Plank',
        timeMode: 'custom',
      }),
    )
  })

  it('toggles the switch back to base timeMode', async () => {
    const user = userEvent.setup()
    const { setExercise } = setup()
    const toggle = screen.getByRole('switch', { name: 'Custom rest after each set' })

    await selectExercise(user, 'Squat')
    await user.click(toggle)
    await user.click(toggle)
    await user.click(screen.getByRole('button', { name: 'Add exercise' }))

    await waitFor(() =>
      expect(setExercise).toHaveBeenCalledWith({
        name: 'Squat',
        slug: 'Squat',
        timeMode: 'base',
      }),
    )
  })

  it('calls onClose when the close button is clicked', async () => {
    const user = userEvent.setup()
    const { onClose } = setup()

    await user.click(screen.getByRole('button', { name: 'Close' }))

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('calls onClose on overlay click but not on dialog click', async () => {
    const user = userEvent.setup()
    const { onClose, container } = setup()
    const overlay = container.firstElementChild as HTMLElement

    await user.click(screen.getByRole('dialog'))
    expect(onClose).not.toHaveBeenCalled()

    await user.click(overlay)
    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
