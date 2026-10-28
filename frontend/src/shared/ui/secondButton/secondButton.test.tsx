import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import SecondButton from './SecondButton'

describe('SecondButton', () => {
  it('renders button with text, children and calls onClick', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <SecondButton text="Add Set" onClick={onClick}>
        <span>icon</span>
      </SecondButton>,
    )

    const button = screen.getByRole('button')
    expect(button).toHaveTextContent('Add Set')
    expect(button).toContainElement(screen.getByText('icon'))

    await user.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
