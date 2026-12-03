import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook } from '@testing-library/react'
import type { UseFormSetError } from 'react-hook-form'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import login from '../api/login'

import type { SignIn } from './SignInSchema'
import useSignIn from './useSignIn'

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
vi.mock('../api/login', () => ({ default: vi.fn() }))

const loginMock = vi.mocked(login)

const makeWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  })

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

const credentials: SignIn = { login: 'Alice', password: 'secret' }

const renderSignIn = () =>
  renderHook(() => useSignIn(vi.fn() as unknown as UseFormSetError<SignIn>), {
    wrapper: makeWrapper(),
  })

describe('useSignIn', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    t.has.mockReturnValue(true)
  })

  it('logs in, stores the user and redirects to redirectTo', async () => {
    getRedirect.mockReturnValue('/settings')
    loginMock.mockResolvedValue({
      success: true,
      data: { user: { name: 'Alice' }, csrfToken: 'c1' },
    } as never)
    const { result } = renderSignIn()

    await act(async () => {
      await result.current.onSubmit(credentials)
    })

    expect(loginMock).toHaveBeenCalledWith(credentials)
    expect(setUser).toHaveBeenCalledWith({ user: 'Alice', csrfToken: 'c1' })
    expect(push).toHaveBeenCalledWith('/settings')
  })

  it('redirects to the root when there is no redirectTo', async () => {
    getRedirect.mockReturnValue(null)
    loginMock.mockResolvedValue({
      success: true,
      data: { user: { name: 'Alice' }, csrfToken: 'c1' },
    } as never)
    const { result } = renderSignIn()

    await act(async () => {
      await result.current.onSubmit(credentials)
    })

    expect(push).toHaveBeenCalledWith('/')
  })

  it('sets the translated error for a known code', async () => {
    const setError = vi.fn()
    loginMock.mockResolvedValue({
      success: false,
      message: 'bad',
      code: 'INVALID_LOGIN_OR_PASSWORD',
      status: 401,
    } as never)
    const { result } = renderHook(() => useSignIn(setError as unknown as UseFormSetError<SignIn>), {
      wrapper: makeWrapper(),
    })

    await act(async () => {
      await result.current.onSubmit(credentials).catch(() => undefined)
    })

    expect(setError).toHaveBeenCalledWith('root.server', {
      message: 'tr:INVALID_LOGIN_OR_PASSWORD',
    })
    expect(push).not.toHaveBeenCalled()
  })

  it('falls back to a generic error for an unknown code', async () => {
    t.has.mockReturnValue(false)
    const setError = vi.fn()
    loginMock.mockResolvedValue({
      success: false,
      message: 'oops',
      code: 'UNKNOWN',
      status: 500,
    } as never)
    const { result } = renderHook(() => useSignIn(setError as unknown as UseFormSetError<SignIn>), {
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
