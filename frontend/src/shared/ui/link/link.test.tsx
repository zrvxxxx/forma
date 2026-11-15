import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(),
}))

vi.mock('next/link', () => ({
  default: ({ children, ...props }: { children: React.ReactNode; href?: string }) => (
    <a {...props}>{children}</a>
  ),
}))

import Link from './Link'

describe('Link', () => {
  it('renders anchor with href and text', () => {
    render(<Link href="/sign-up" text="No account? Sign up" />)

    const link = screen.getByRole('link', { name: 'No account? Sign up' })
    expect(link).toHaveAttribute('href', '/sign-up?')
  })
})
