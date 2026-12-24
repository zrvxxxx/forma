import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const { searchParams } = vi.hoisted(() => ({
  searchParams: {
    value: new URLSearchParams() as URLSearchParams | null,
  },
}))

vi.mock('next/navigation', () => ({
  useSearchParams: () => searchParams.value,
}))

vi.mock('next/link', () => ({
  default: ({ children, ...props }: { children: React.ReactNode; href?: string }) => (
    <a {...props}>{children}</a>
  ),
}))

import Link from './Link'

describe('Link', () => {
  beforeEach(() => {
    searchParams.value = new URLSearchParams()
  })

  it('renders anchor with href and text', () => {
    render(<Link href="/sign-up" text="No account? Sign up" />)

    const link = screen.getByRole('link', { name: 'No account? Sign up' })
    expect(link).toHaveAttribute('href', '/sign-up?')
  })

  it('preserves existing query parameters in the link', () => {
    searchParams.value = new URLSearchParams('lang=en&from=home')

    render(<Link href="/settings" text="Settings" />)

    expect(screen.getByRole('link', { name: 'Settings' })).toHaveAttribute(
      'href',
      '/settings?lang=en&from=home',
    )
  })

  it('handles unavailable search parameters', () => {
    searchParams.value = null

    render(<Link href="/settings" text="Settings" />)

    expect(screen.getByRole('link', { name: 'Settings' })).toHaveAttribute('href', '/settings?')
  })
})
