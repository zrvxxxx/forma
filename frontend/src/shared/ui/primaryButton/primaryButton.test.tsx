import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import PrimaryButton from './PrimaryButton'

describe('PrimaryButton', () => {
  it('renders button with text and calls onClick', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<PrimaryButton text="Sign in" onClick={onClick} />)

    const button = screen.getByRole('button', { name: 'Sign in' })
    expect(button).toBeInTheDocument()
    expect(button).not.toBeDisabled()

    await user.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('renders disabled button when disabled is true', () => {
    render(<PrimaryButton text="Sign in" disabled />)

    const button = screen.getByRole('button', { name: 'Sign in' })
    expect(button).toBeDisabled()
  })
})
