import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

const setTheme = vi.hoisted(() => vi.fn())

vi.mock('next-themes', () => ({
  useTheme: () => ({ theme: 'dark', setTheme: setTheme.value }),
}))

import ThemeSettings from './ThemeSettings'

describe('ThemeSettings', () => {
  it('renders theme settings section with ThemeSwitch', () => {
    render(<ThemeSettings />)

    expect(screen.getByRole('region', { name: 'Theme' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Theme' })).toBeInTheDocument()
    expect(screen.getByText('Switch between light and dark appearance.')).toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'Theme' })).toBeInTheDocument()
  })
})
