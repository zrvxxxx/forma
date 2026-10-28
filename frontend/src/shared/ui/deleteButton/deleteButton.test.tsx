import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import DeleteButton from './DeleteButton'

describe('DeleteButton', () => {
  it('renders delete button with aria-label and calls onClick', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<DeleteButton ariaLabel="Delete exercise" onClick={onClick} />)

    const button = screen.getByRole('button', { name: 'Delete exercise' })
    expect(button).toBeInTheDocument()

    await user.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
