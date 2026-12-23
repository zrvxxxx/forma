import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('next/link', () => ({
  default: ({ children, ...props }: { children: React.ReactNode; href?: string }) => (
    <a {...props}>{children}</a>
  ),
}))

vi.mock('@/features/signIn', () => ({
  default: () => <div data-testid="sign-in-form" />,
}))

import SignInPage from './SignInPage'

describe('SignInPage', () => {
  it('renders the page header and sign in form', () => {
    render(<SignInPage />)

    expect(screen.getByRole('heading', { level: 1, name: 'Sign in' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back' })).toHaveAttribute('href', '/')
    expect(screen.getByTestId('sign-in-form')).toBeInTheDocument()
  })
})
