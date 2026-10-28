import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('react-hook-form', () => ({
  useForm: () => ({
    register: vi.fn(() => ({ onChange: vi.fn(), onBlur: vi.fn(), name: 'login', ref: vi.fn() })),
    handleSubmit: vi.fn((fn) => fn),
    formState: { errors: {}, isSubmitting: false },
  }),
}))

import SignUp from './SignUp'

describe('SignUp', () => {
  it('renders sign up form with fields and submit button', () => {
    render(<SignUp />)

    const form = screen.getByRole('form', { name: 'Sign up' })
    expect(form).toBeInTheDocument()
    expect(screen.getByLabelText('Login')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(screen.getByLabelText('Confirm password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign up' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Have account\? Sign in/i })).toBeInTheDocument()
  })
})
