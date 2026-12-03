import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import RestRow from './RestRow'

describe('RestRow', () => {
  it('opens the rest picker for an unconfirmed base rest', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<RestRow restTime="01:30" timeMode="base" state="unconfirmed" onClick={onClick} />)

    expect(screen.getByText('Rest per set')).toBeInTheDocument()
    expect(screen.getByText('01:30')).toBeInTheDocument()

    await user.click(screen.getByRole('button'))

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('does not render a button for a confirmed base rest', () => {
    render(<RestRow restTime="01:30" timeMode="base" state="confirmed" onClick={vi.fn()} />)

    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.getByText('01:30')).toBeInTheDocument()
  })

  it('shows a custom badge for a custom rest', () => {
    render(<RestRow restTime="01:30" timeMode="custom" state="unconfirmed" onClick={vi.fn()} />)

    expect(screen.getByText('Custom')).toBeInTheDocument()
    expect(screen.queryByRole('button')).toBeNull()
  })
})
