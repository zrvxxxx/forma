import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'

import ExerciseAddModal from './ExerciseAddModal'

const setup = (overrides: Partial<Parameters<typeof ExerciseAddModal>[0]> = {}) => {
  const setExercise = vi.fn()
  const onClose = vi.fn()
  const utils = render(
    <ExerciseAddModal setExercise={setExercise} onClose={onClose} {...overrides} />,
  )
  return { setExercise, onClose, ...utils }
}

const getNameError = () => document.getElementById('exercise-name-error')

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
    expect(screen.getByLabelText('Exercise name')).toBeInTheDocument()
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

    await user.type(screen.getByLabelText('Exercise name'), 'a'.repeat(41))
    await user.click(screen.getByRole('button', { name: 'Add exercise' }))

    await waitFor(() => expect(getNameError()).toBeInTheDocument())
    expect(setExercise).not.toHaveBeenCalled()
    expect(onClose).not.toHaveBeenCalled()
  })

  it('submits a base timeMode exercise, calls onClose and resets the name', async () => {
    const user = userEvent.setup()
    const { setExercise, onClose } = setup()

    await user.type(screen.getByLabelText('Exercise name'), 'Bench Press')
    await user.click(screen.getByRole('button', { name: 'Add exercise' }))

    await waitFor(() => expect(setExercise).toHaveBeenCalledTimes(1))
    expect(setExercise).toHaveBeenCalledWith({ name: 'Bench Press', timeMode: 'base' })
    expect(onClose).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(screen.getByLabelText('Exercise name')).toHaveValue(''))
  })

  it('submits a custom timeMode exercise after the switch is toggled on', async () => {
    const user = userEvent.setup()
    const { setExercise } = setup()

    await user.type(screen.getByLabelText('Exercise name'), 'Plank')
    await user.click(screen.getByRole('switch', { name: 'Custom rest after each set' }))
    await user.click(screen.getByRole('button', { name: 'Add exercise' }))

    await waitFor(() =>
      expect(setExercise).toHaveBeenCalledWith({ name: 'Plank', timeMode: 'custom' }),
    )
  })

  it('toggles the switch back to base timeMode', async () => {
    const user = userEvent.setup()
    const { setExercise } = setup()
    const toggle = screen.getByRole('switch', { name: 'Custom rest after each set' })

    await user.type(screen.getByLabelText('Exercise name'), 'Squat')
    await user.click(toggle)
    await user.click(toggle)
    await user.click(screen.getByRole('button', { name: 'Add exercise' }))

    await waitFor(() =>
      expect(setExercise).toHaveBeenCalledWith({ name: 'Squat', timeMode: 'base' }),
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
