import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import WorkoutDate from './WorkoutDate'

describe('WorkoutDate', () => {
  it('rejects an invalid day', async () => {
    const user = userEvent.setup()
    const setDate = vi.fn()
    render(<WorkoutDate setDate={setDate} />)

    await user.type(screen.getByLabelText('Day'), '32')
    await user.type(screen.getByLabelText('Month'), '1')
    await user.type(screen.getByLabelText('Year'), '2024')
    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Day: from 1 to 31'))
    expect(setDate).not.toHaveBeenCalled()
  })

  it('confirms a valid date and lets the user edit it again', async () => {
    const user = userEvent.setup()
    const setDate = vi.fn()
    render(<WorkoutDate setDate={setDate} />)

    await user.type(screen.getByLabelText('Day'), '15')
    await user.type(screen.getByLabelText('Month'), '1')
    await user.type(screen.getByLabelText('Year'), '2024')
    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    await waitFor(() => expect(setDate).toHaveBeenCalledWith('2024-01-15'))
    expect(screen.getByText('15')).toBeInTheDocument()
    expect(screen.getByText('2024')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    expect(setDate).toHaveBeenLastCalledWith(null)
    expect(screen.getByLabelText('Day')).toBeInTheDocument()
  })
})
