import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('react-hook-form', () => ({
  useForm: () => ({
    register: vi.fn(() => ({ onChange: vi.fn(), onBlur: vi.fn(), name: 'login', ref: vi.fn() })),
    handleSubmit: vi.fn((fn) => fn),
    formState: { errors: {}, isSubmitting: false },
  }),
}))

import SignIn from './SignIn'

describe('SignIn', () => {
  it('renders sign in form with fields and submit button', () => {
    render(<SignIn />)

    const form = screen.getByRole('form', { name: 'Sign in' })
    expect(form).toBeInTheDocument()
    expect(screen.getByLabelText('Login')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /No account\? Sign up/i })).toBeInTheDocument()
  })
})
