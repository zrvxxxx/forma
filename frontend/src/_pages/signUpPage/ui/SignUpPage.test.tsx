import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('next/link', () => ({
  default: ({ children, ...props }: { children: React.ReactNode; href?: string }) => (
    <a {...props}>{children}</a>
  ),
}))

vi.mock('@/features/signUp', () => ({
  default: () => <div data-testid="sign-up-form" />,
}))

import SignUpPage from './SignUpPage'

describe('SignUpPage', () => {
  it('renders the page header and sign up form', () => {
    render(<SignUpPage />)

    expect(screen.getByRole('heading', { level: 1, name: 'Sign up' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back' })).toHaveAttribute('href', '/')
    expect(screen.getByTestId('sign-up-form')).toBeInTheDocument()
  })
})
