import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

const setError = vi.fn()
const clearErrors = vi.fn()

vi.mock('../model/useSignIn', () => ({
  default: () => ({ onSubmit: vi.fn() }),
}))

vi.mock('react-hook-form', () => ({
  useForm: () => ({
    register: vi.fn(() => ({ onChange: vi.fn(), onBlur: vi.fn(), name: 'login', ref: vi.fn() })),
    handleSubmit: vi.fn((fn) => fn),
    setError,
    clearErrors,
    formState: { errors: { root: { server: { message: 'ошибка' } } }, isSubmitting: false },
  }),
}))

vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn() }),
}))

vi.mock('@/app/_providers/UserProvider', () => ({
  useUser: () => ({ setUser: vi.fn() }),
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
