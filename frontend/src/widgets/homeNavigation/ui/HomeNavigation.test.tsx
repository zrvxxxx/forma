import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/app/_providers/UserProvider', () => ({
  useUser: () => ({ user: 'egor' }),
}))

vi.mock('next/link', () => ({
  default: ({ children, ...props }: { children: React.ReactNode; href?: string }) => (
    <a {...props}>{children}</a>
  ),
}))

import HomeNavigation from './HomeNavigation'

describe('HomeNavigation', () => {
  it('renders navigation with five items', () => {
    render(<HomeNavigation />)

    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(nav).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /NEW WORKOUT/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /EXERCISES/i })).toHaveAttribute('href', '/exercises')
    expect(screen.getByRole('link', { name: /HISTORY/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /STATISTICS/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /SETTINGS/i })).toBeInTheDocument()
  })
})
