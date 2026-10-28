import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import SwitchButton from './SwitchButton'

describe('SwitchButton', () => {
  it('renders switch with aria-label, active state and calls onClick', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <SwitchButton isActive ariaLabel="Custom rest after each set" onClick={onClick} />,
    )

    const button = screen.getByRole('switch', { name: 'Custom rest after each set' })
    expect(button).toBeInTheDocument()
    expect(button.className).toContain('switchOn')

    await user.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('renders switch inactive when isActive is false', () => {
    render(<SwitchButton isActive={false} ariaLabel="Custom" onClick={vi.fn()} />)

    const button = screen.getByRole('switch', { name: 'Custom' })
    expect(button).toBeInTheDocument()
    expect(button.className).not.toContain('switchOn')
  })
})
