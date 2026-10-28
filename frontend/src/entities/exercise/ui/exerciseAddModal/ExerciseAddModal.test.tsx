import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import ExerciseAddModal from './ExerciseAddModal'

const setup = (overrides: Partial<Parameters<typeof ExerciseAddModal>[0]> = {}) => {
  const setExercise = vi.fn()
  const onClose = vi.fn()
  render(<ExerciseAddModal setExercise={setExercise} onClose={onClose} {...overrides} />)
  return { setExercise, onClose }
}

describe('ExerciseAddModal', () => {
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

  it('does not submit an empty exercise name', async () => {
    const user = userEvent.setup()
    const { setExercise } = setup()

    await user.click(screen.getByRole('button', { name: 'Add exercise' }))

    expect(setExercise).not.toHaveBeenCalled()
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('does not submit a name longer than 40 characters', async () => {
    const user = userEvent.setup()
    const { setExercise } = setup()

    await user.type(screen.getByLabelText('Exercise name'), 'a'.repeat(41))
    await user.click(screen.getByRole('button', { name: 'Add exercise' }))

    expect(setExercise).not.toHaveBeenCalled()
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('submits a base timeMode exercise and calls onClose', async () => {
    const user = userEvent.setup()
    const { setExercise, onClose } = setup()

    await user.type(screen.getByLabelText('Exercise name'), 'Bench Press')
    await user.click(screen.getByRole('button', { name: 'Add exercise' }))

    expect(setExercise).toHaveBeenCalledTimes(1)
    expect(setExercise).toHaveBeenCalledWith({ name: 'Bench Press', timeMode: 'base' })
    expect(onClose).toHaveBeenCalled()
    expect(screen.getByLabelText('Exercise name')).toHaveValue('')
  })

  it('submits a custom timeMode exercise after the switch is toggled on', async () => {
    const user = userEvent.setup()
    const { setExercise } = setup()

    await user.type(screen.getByLabelText('Exercise name'), 'Plank')
    await user.click(screen.getByRole('switch', { name: 'Custom rest after each set' }))
    await user.click(screen.getByRole('button', { name: 'Add exercise' }))

    expect(setExercise).toHaveBeenCalledWith({ name: 'Plank', timeMode: 'custom' })
  })

  it('toggles the switch back to base timeMode', async () => {
    const user = userEvent.setup()
    const { setExercise } = setup()

    await user.type(screen.getByLabelText('Exercise name'), 'Squat')
    await user.click(screen.getByRole('switch', { name: 'Custom rest after each set' }))
    await user.click(screen.getByRole('switch', { name: 'Custom rest after each set' }))
    await user.click(screen.getByRole('button', { name: 'Add exercise' }))

    expect(setExercise).toHaveBeenCalledWith({ name: 'Squat', timeMode: 'base' })
  })

  it('calls onClose when the close button is clicked', async () => {
    const user = userEvent.setup()
    const { onClose } = setup()

    await user.click(screen.getByRole('button', { name: 'Close' }))

    expect(onClose).toHaveBeenCalled()
  })

  it('calls onClose on overlay click but not on dialog click', async () => {
    const user = userEvent.setup()
    const { onClose } = setup()

    await user.click(screen.getByRole('dialog'))
    expect(onClose).not.toHaveBeenCalled()

    await user.click(screen.getByRole('presentation'))
    expect(onClose).toHaveBeenCalled()
  })
})
