import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import NoteTextarea from './NoteTextarea'

describe('NoteTextarea', () => {
  it('shows the counter and updates it while typing', async () => {
    const user = userEvent.setup()
    render(<NoteTextarea placeholder="Add a note" ariaLabel="Note" setText={vi.fn()} />)

    expect(screen.getByText('0/500')).toBeInTheDocument()

    await user.type(screen.getByRole('textbox', { name: 'Note' }), 'abcd')

    expect(screen.getByText('4/500')).toBeInTheDocument()
  })

  it('does not confirm an empty note', async () => {
    const user = userEvent.setup()
    const setText = vi.fn()
    render(<NoteTextarea placeholder="Add a note" ariaLabel="Note" setText={setText} />)

    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    expect(setText).not.toHaveBeenCalled()
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('confirms a note and allows editing it again', async () => {
    const user = userEvent.setup()
    const setText = vi.fn()
    render(<NoteTextarea placeholder="Add a note" ariaLabel="Note" setText={setText} />)

    await user.type(screen.getByRole('textbox', { name: 'Note' }), 'More volume')
    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    expect(setText).toHaveBeenCalledWith('More volume')
    expect(screen.getByText('More volume')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    expect(setText).toHaveBeenLastCalledWith()
    expect(screen.getByRole('textbox', { name: 'Note' })).toBeInTheDocument()
  })
})
