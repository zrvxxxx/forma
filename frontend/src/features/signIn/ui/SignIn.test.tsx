import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const { setError, clearErrors, onSubmit, state } = vi.hoisted(() => ({
  setError: vi.fn(),
  clearErrors: vi.fn(),
  onSubmit: vi.fn(),
  state: {
    errors: {} as {
      login?: { message: string }
      password?: { message: string }
      root?: { server?: { message: string } }
    },
    isSubmitting: false,
  },
}))

vi.mock('../model/useSignIn', () => ({
  default: () => ({ onSubmit }),
}))

vi.mock('react-hook-form', () => ({
  useForm: () => ({
    register: vi.fn(() => ({ onChange: vi.fn(), onBlur: vi.fn(), name: 'login', ref: vi.fn() })),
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

import SignIn from './SignIn'

describe('SignIn', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    state.errors = {}
    state.isSubmitting = false
  })

  it('renders sign in form with fields and submit button', () => {
    render(<SignIn />)

    const form = screen.getByRole('form', { name: 'Sign in' })
    expect(form).toBeInTheDocument()
    expect(screen.getByLabelText('Login')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /No account\? Sign up/i })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('shows field and server errors and clears the server error on change', () => {
    state.errors = {
      login: { message: 'Enter login' },
      password: { message: 'Enter password' },
      root: { server: { message: 'Invalid login or password' } },
    }

    render(<SignIn />)

    expect(screen.getAllByRole('alert')).toHaveLength(3)
    expect(screen.getByText('Enter login')).toBeInTheDocument()
    expect(screen.getByText('Enter password')).toBeInTheDocument()
    expect(screen.getByText('Invalid login or password')).toBeInTheDocument()

    fireEvent.change(screen.getByLabelText('Login'), { target: { value: 'egor' } })

    expect(clearErrors).toHaveBeenCalledWith('root.server')
  })

  it('disables the submit button while signing in', () => {
    state.isSubmitting = true

    render(<SignIn />)

    expect(screen.getByRole('button', { name: 'Signing in...' })).toBeDisabled()
  })
})
