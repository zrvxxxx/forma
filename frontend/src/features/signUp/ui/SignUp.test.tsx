import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const { setError, clearErrors, onSubmit, state } = vi.hoisted(() => ({
  setError: vi.fn(),
  clearErrors: vi.fn(),
  onSubmit: vi.fn(),
  state: {
    errors: {} as {
      name?: { message: string }
      password?: { message: string }
      confirmPassword?: { message: string }
      root?: { server?: { message: string } }
    },
    isSubmitting: false,
  },
}))

vi.mock('../model/useSignUp', () => ({
  default: () => ({ onSubmit }),
}))

vi.mock('react-hook-form', () => ({
  useForm: () => ({
    register: vi.fn(() => ({ onChange: vi.fn(), onBlur: vi.fn(), name: 'name', ref: vi.fn() })),
    handleSubmit: vi.fn((fn) => fn),
    setError,
    clearErrors,
    formState: state,
  }),
}))

vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn() }),
}))

vi.mock('@/app/_providers/UserProvider', () => ({
  useUser: () => ({ setUser: vi.fn() }),
}))

import SignUp from './SignUp'

describe('SignUp', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    state.errors = {}
    state.isSubmitting = false
  })

  it('renders sign up form with fields and submit button', () => {
    render(<SignUp />)

    const form = screen.getByRole('form', { name: 'Sign up' })
    expect(form).toBeInTheDocument()
    expect(screen.getByLabelText('Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(screen.getByLabelText('Confirm password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign up' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Have account\? Sign in/i })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('shows field, confirmation and server errors', () => {
    state.errors = {
      name: { message: 'Name must be at least 3 characters long' },
      password: { message: 'Password must be at least 8 characters long' },
      confirmPassword: { message: 'Passwords do not match' },
      root: { server: { message: 'user with this name already exists' } },
    }

    render(<SignUp />)

    expect(screen.getAllByRole('alert')).toHaveLength(4)
    expect(screen.getByText('Name must be at least 3 characters long')).toBeInTheDocument()
    expect(screen.getByText('Password must be at least 8 characters long')).toBeInTheDocument()
    expect(screen.getByText('Passwords do not match')).toBeInTheDocument()
    expect(screen.getByText('user with this name already exists')).toBeInTheDocument()
  })

  it('disables the submit button while signing up', () => {
    state.isSubmitting = true

    render(<SignUp />)

    expect(screen.getByRole('button', { name: 'Signing up...' })).toBeDisabled()
  })
})
