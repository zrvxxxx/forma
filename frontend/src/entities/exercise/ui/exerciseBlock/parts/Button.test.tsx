import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import Button from './Button'

describe('exercise Button', () => {
  it('deletes the exercise from the unconfirmed state', async () => {
    const user = userEvent.setup()
    const deleteExercise = vi.fn()
    render(
      <Button
        blockState="unconfirmed"
        setBlockState={vi.fn()}
        setExerciseConfirmed={vi.fn()}
        deleteExercise={deleteExercise}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Delete exercise' }))

    expect(deleteExercise).toHaveBeenCalledTimes(1)
  })

  it('confirms the exercise from the unconfirmed state', async () => {
    const user = userEvent.setup()
    const setBlockState = vi.fn()
    const setExerciseConfirmed = vi.fn()
    render(
      <Button
        blockState="unconfirmed"
        setBlockState={setBlockState}
        setExerciseConfirmed={setExerciseConfirmed}
        deleteExercise={vi.fn()}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    expect(setExerciseConfirmed).toHaveBeenCalledWith(true)
    expect(setBlockState).toHaveBeenCalledWith('confirmed')
  })

  it('switches back to editing from the confirmed state', async () => {
    const user = userEvent.setup()
    const setBlockState = vi.fn()
    const setExerciseConfirmed = vi.fn()
    render(
      <Button
        blockState="confirmed"
        setBlockState={setBlockState}
        setExerciseConfirmed={setExerciseConfirmed}
        deleteExercise={vi.fn()}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Edit set' }))

    expect(setExerciseConfirmed).toHaveBeenCalledWith(false)
    expect(setBlockState).toHaveBeenCalledWith('unconfirmed')
  })
})
