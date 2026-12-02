import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import WorkoutName from './WorkoutName'

describe('WorkoutName', () => {
  it('requires a non-empty name', async () => {
    const user = userEvent.setup()
    const setName = vi.fn()
    render(<WorkoutName setName={setName} />)

    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('nameMin1'))
    expect(setName).not.toHaveBeenCalled()
  })

  it('confirms the name and lets the user edit it again', async () => {
    const user = userEvent.setup()
    const setName = vi.fn()
    render(<WorkoutName setName={setName} />)

    await user.type(screen.getByRole('textbox'), 'Leg day')
    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    await waitFor(() => expect(setName).toHaveBeenCalledWith('Leg day'))
    expect(screen.getByText('Leg day')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    expect(setName).toHaveBeenLastCalledWith(null)
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })
})
