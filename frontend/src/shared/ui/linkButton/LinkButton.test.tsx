import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import LinkButton from './LinkButton'

const { back } = vi.hoisted(() => ({ back: vi.fn() }))

vi.mock('next/navigation', () => ({ useRouter: () => ({ back }) }))
vi.mock('next/link', () => ({
  default: ({
    href,
    children,
    onClick,
    'aria-label': ariaLabel,
    className,
  }: {
    href: string
    children?: React.ReactNode
    onClick?: (event: React.MouseEvent) => void
    'aria-label'?: string
    className?: string
  }) => (
    <a href={href} aria-label={ariaLabel} className={className} onClick={onClick}>
      {children}
    </a>
  ),
}))

describe('LinkButton', () => {
  it('renders a button with the confirm label when clickable', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<LinkButton onClick={onClick}>Confirm</LinkButton>)

    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('uses a custom aria label for the button', () => {
    render(
      <LinkButton onClick={vi.fn()} ariaLabel="Custom">
        Confirm
      </LinkButton>,
    )

    expect(screen.getByRole('button', { name: 'Custom' })).toBeInTheDocument()
  })

  it('renders a link to the given href', () => {
    render(<LinkButton href="/history">Back</LinkButton>)

    expect(screen.getByRole('link', { name: 'Back' })).toHaveAttribute('href', '/history')
    expect(back).not.toHaveBeenCalled()
  })

  it('navigates back for the default hash href', async () => {
    const user = userEvent.setup()
    render(<LinkButton>Back</LinkButton>)

    await user.click(screen.getByRole('link', { name: 'Back' }))

    expect(back).toHaveBeenCalledTimes(1)
  })
})
