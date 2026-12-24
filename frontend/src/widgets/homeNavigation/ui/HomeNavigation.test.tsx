import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const { userState } = vi.hoisted(() => ({
  userState: { user: 'egor' as string | null },
}))

vi.mock('@/app/_providers/UserProvider', () => ({
  useUser: () => ({ user: userState.user }),
}))

vi.mock('next/link', () => ({
  default: ({
    children,
    href,
    ...props
  }: {
    children: React.ReactNode
    href: string | { pathname: string; query?: Record<string, string> | null }
  }) => {
    const resolvedHref =
      typeof href === 'string'
        ? href
        : `${href.pathname}${href.query ? `?${new URLSearchParams(href.query).toString()}` : ''}`

    return (
      <a href={resolvedHref} {...props}>
        {children}
      </a>
    )
  },
}))

import HomeNavigation from './HomeNavigation'

describe('HomeNavigation', () => {
  beforeEach(() => {
    userState.user = 'egor'
  })

  it('renders navigation with five items for an authenticated user', () => {
    render(<HomeNavigation />)

    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(nav).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /NEW WORKOUT/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /EXERCISES/i })).toHaveAttribute('href', '/exercises')
    expect(screen.getByRole('link', { name: /HISTORY/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /STATISTICS/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /SETTINGS/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /NEW WORKOUT/i })).toHaveAttribute(
      'href',
      '/workouts/new',
    )
  })

  it('redirects unauthenticated users to sign in with a return path', () => {
    userState.user = null

    render(<HomeNavigation />)

    expect(screen.getByRole('link', { name: /NEW WORKOUT/i })).toHaveAttribute(
      'href',
      '/sign-in?redirectTo=%2Fworkouts%2Fnew',
    )
    expect(screen.getByRole('link', { name: /HISTORY/i })).toHaveAttribute(
      'href',
      '/sign-in?redirectTo=%2Fworkouts',
    )
    expect(screen.getByRole('link', { name: /STATISTICS/i })).toHaveAttribute(
      'href',
      '/sign-in?redirectTo=%2Fstatistics',
    )
    expect(screen.getByRole('link', { name: /SETTINGS/i })).toHaveAttribute(
      'href',
      '/sign-in?redirectTo=%2Fsettings',
    )
    expect(screen.getByRole('link', { name: /EXERCISES/i })).toHaveAttribute('href', '/exercises')
  })
})
