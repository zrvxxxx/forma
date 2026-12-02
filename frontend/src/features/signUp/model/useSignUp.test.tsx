import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook } from '@testing-library/react'
import type { UseFormSetError } from 'react-hook-form'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import register from '../api/register'

import type { SignUp } from './SignUpSchema'
import useSignUp from './useSignUp'

const { push, getRedirect, setUser, t } = vi.hoisted(() => {
  const t = Object.assign(
    vi.fn((key: string) => `tr:${key}`),
    {
      has: vi.fn(() => true),
    },
  )

  return { push: vi.fn(), getRedirect: vi.fn(), setUser: vi.fn(), t }
})

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push }),
  useSearchParams: () => ({ get: getRedirect }),
}))
vi.mock('next-intl', () => ({ useTranslations: () => t }))
vi.mock('@/app/_providers/UserProvider', () => ({ useUser: () => ({ setUser }) }))
vi.mock('../api/register', () => ({ default: vi.fn() }))

const registerMock = vi.mocked(register)

const makeWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  })

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

const credentials: SignUp = {
  name: 'Alice',
  password: 'secret123',
  confirmPassword: 'secret123',
}

const renderSignUp = () =>
  renderHook(() => useSignUp(vi.fn() as unknown as UseFormSetError<SignUp>), {
    wrapper: makeWrapper(),
  })

describe('useSignUp', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    t.has.mockReturnValue(true)
  })

  it('registers with an idempotency key, stores the user and redirects', async () => {
    getRedirect.mockReturnValue('/settings')
    registerMock.mockResolvedValue({
      success: true,
      data: { user: { name: 'Alice' }, csrfToken: 'c1' },
    } as never)
    const { result } = renderSignUp()

    await act(async () => {
      await result.current.onSubmit(credentials)
    })

    expect(registerMock).toHaveBeenCalledWith(credentials, expect.any(String))
    expect(setUser).toHaveBeenCalledWith({ user: 'Alice', csrfToken: 'c1' })
    expect(push).toHaveBeenCalledWith('/settings')
  })

  it('redirects to the root when there is no redirectTo', async () => {
    getRedirect.mockReturnValue(null)
    registerMock.mockResolvedValue({
      success: true,
      data: { user: { name: 'Alice' }, csrfToken: 'c1' },
    } as never)
    const { result } = renderSignUp()

    await act(async () => {
      await result.current.onSubmit(credentials)
    })

    expect(push).toHaveBeenCalledWith('/')
  })

  it('sets the translated error for a known code', async () => {
    const setError = vi.fn()
    registerMock.mockResolvedValue({
      success: false,
      message: 'taken',
      code: 'USER_ALREADY_EXISTS',
      status: 409,
    } as never)
    const { result } = renderHook(() => useSignUp(setError as unknown as UseFormSetError<SignUp>), {
      wrapper: makeWrapper(),
    })

    await act(async () => {
      await result.current.onSubmit(credentials).catch(() => undefined)
    })

    expect(setError).toHaveBeenCalledWith('root.server', {
      message: 'tr:USER_ALREADY_EXISTS',
    })
    expect(push).not.toHaveBeenCalled()
  })

  it('falls back to a generic error for an unknown code', async () => {
    t.has.mockReturnValue(false)
    const setError = vi.fn()
    registerMock.mockResolvedValue({
      success: false,
      message: 'oops',
      code: 'UNKNOWN',
      status: 500,
    } as never)
    const { result } = renderHook(() => useSignUp(setError as unknown as UseFormSetError<SignUp>), {
      wrapper: makeWrapper(),
    })

    await act(async () => {
      await result.current.onSubmit(credentials).catch(() => undefined)
    })

    expect(setError).toHaveBeenCalledWith('root.server', {
      message: 'tr:SERVER_ERROR',
    })
  })
})
