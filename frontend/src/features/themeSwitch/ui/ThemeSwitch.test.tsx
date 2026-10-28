import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

const setTheme = vi.hoisted(() => vi.fn())

vi.mock('next-themes', () => ({
  useTheme: () => ({ theme: 'dark', setTheme }),
}))

import ThemeSwitch from './ThemeSwitch'

describe('ThemeSwitch', () => {
  it('renders theme group with dark and light buttons', () => {
    render(<ThemeSwitch />)

    const group = screen.getByRole('group', { name: 'Theme' })
    expect(group).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Dark' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Light' })).toBeInTheDocument()
  })

  it('calls setTheme when a theme button is clicked', async () => {
    const user = userEvent.setup()
    setTheme.mockClear()

    render(<ThemeSwitch />)
    await user.click(screen.getByRole('button', { name: 'Light' }))
    expect(setTheme).toHaveBeenCalledWith('light')
  })
})
