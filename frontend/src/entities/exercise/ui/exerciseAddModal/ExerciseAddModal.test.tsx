import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import ExerciseAddModal from './ExerciseAddModal'

const openModal = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.click(screen.getByRole('button', { name: 'Add Exercise' }))

  return screen.getByRole('dialog')
}

describe('ExerciseAddModal', () => {
  it('keeps the dialog hidden until the trigger button is clicked', async () => {
    const user = userEvent.setup()
    render(<ExerciseAddModal setExercise={vi.fn()} />)

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Add Exercise' }))

    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(dialog).toHaveAccessibleName('New Exercise')
  })

  it('closes the dialog with the close button', async () => {
    const user = userEvent.setup()
    render(<ExerciseAddModal setExercise={vi.fn()} />)

    const dialog = await openModal(user)
    await user.click(within(dialog).getByRole('button', { name: 'Close' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('closes on overlay click but keeps the dialog when its own area is clicked', async () => {
    const user = userEvent.setup()
    render(<ExerciseAddModal setExercise={vi.fn()} />)

    await openModal(user)

    await user.click(screen.getByRole('dialog'))
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    await user.click(screen.getByRole('presentation'))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('does not submit an empty exercise name', async () => {
    const user = userEvent.setup()
    const setExercise = vi.fn()
    render(<ExerciseAddModal setExercise={setExercise} />)

    const dialog = await openModal(user)
    await user.click(within(dialog).getByRole('button', { name: 'Add exercise' }))

    expect(setExercise).not.toHaveBeenCalled()
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('does not submit a name longer than 40 characters', async () => {
    const user = userEvent.setup()
    const setExercise = vi.fn()
    render(<ExerciseAddModal setExercise={setExercise} />)

    const dialog = await openModal(user)
    await user.type(within(dialog).getByLabelText('Exercise name'), 'a'.repeat(41))
    await user.click(within(dialog).getByRole('button', { name: 'Add exercise' }))

    expect(setExercise).not.toHaveBeenCalled()
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('submits a base timeMode exercise, closes the dialog and resets the name', async () => {
    const user = userEvent.setup()
    const setExercise = vi.fn()
    render(<ExerciseAddModal setExercise={setExercise} />)

    const dialog = await openModal(user)
    await user.type(within(dialog).getByLabelText('Exercise name'), 'Bench Press')
    await user.click(within(dialog).getByRole('button', { name: 'Add exercise' }))

    expect(setExercise).toHaveBeenCalledTimes(1)
    expect(setExercise).toHaveBeenCalledWith({ name: 'Bench Press', timeMode: 'base' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    const reopenedDialog = await openModal(user)
    expect(within(reopenedDialog).getByLabelText('Exercise name')).toHaveValue('')
  })

  it('submits a custom timeMode exercise after the switch is toggled on', async () => {
    const user = userEvent.setup()
    const setExercise = vi.fn()
    render(<ExerciseAddModal setExercise={setExercise} />)

    const dialog = await openModal(user)
    await user.type(within(dialog).getByLabelText('Exercise name'), 'Plank')
    await user.click(within(dialog).getByRole('switch', { name: 'Custom rest after each set' }))
    await user.click(within(dialog).getByRole('button', { name: 'Add exercise' }))

    expect(setExercise).toHaveBeenCalledWith({ name: 'Plank', timeMode: 'custom' })
  })

  it('toggles the switch back to base timeMode', async () => {
    const user = userEvent.setup()
    const setExercise = vi.fn()
    render(<ExerciseAddModal setExercise={setExercise} />)

    const dialog = await openModal(user)
    await user.type(within(dialog).getByLabelText('Exercise name'), 'Squat')
    await user.click(within(dialog).getByRole('switch', { name: 'Custom rest after each set' }))
    await user.click(within(dialog).getByRole('switch', { name: 'Custom rest after each set' }))
    await user.click(within(dialog).getByRole('button', { name: 'Add exercise' }))

    expect(setExercise).toHaveBeenCalledWith({ name: 'Squat', timeMode: 'base' })
  })
})
