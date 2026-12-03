import { describe, expect, it, vi } from 'vitest'

import type { AuthRequest } from './auth-request.js'
import { AuthController } from './auth.controller.js'
import type { AuthService } from './auth.service.js'

const serviceMock = {
  register: vi.fn(),
  login: vi.fn(),
  getMe: vi.fn(),
}

const makeController = () => new AuthController(serviceMock as unknown as AuthService)

const makeRequest = () =>
  ({
    session: {} as Record<string, string>,
    csrfToken: vi.fn(() => 'csrf-token'),
  }) as unknown as AuthRequest

describe('AuthController', () => {
  it('register creates the user, stores the session and returns the csrf token', async () => {
    const controller = makeController()
    const req = makeRequest()
    serviceMock.register.mockResolvedValue({ id: '1', name: 'Alice' })

    const result = await controller.register(
      { name: 'Alice', password: 'secret123', confirmPassword: 'secret123' },
      req,
    )

    expect(serviceMock.register).toHaveBeenCalledWith({
      name: 'Alice',
      password: 'secret123',
      confirmPassword: 'secret123',
    })
    expect(req.session.userId).toBe('1')
    expect(result).toEqual({
      success: true,
      data: { user: { id: '1', name: 'Alice' }, csrfToken: 'csrf-token' },
    })
  })

  it('login stores the session and returns the csrf token', async () => {
    const controller = makeController()
    const req = makeRequest()
    serviceMock.login.mockResolvedValue({ id: '1', name: 'Alice' })

    const result = await controller.login({ login: 'Alice', password: 'secret123' }, req)

    expect(req.session.userId).toBe('1')
    expect(result).toEqual({
      success: true,
      data: { user: { id: '1', name: 'Alice' }, csrfToken: 'csrf-token' },
    })
  })

  it('me returns the current user and the csrf token', async () => {
    const controller = makeController()
    serviceMock.getMe.mockResolvedValue({ name: 'Alice' })

    const result = await controller.me({ userId: '1' }, 'csrf-token')

    expect(serviceMock.getMe).toHaveBeenCalledWith('1')
    expect(result).toEqual({
      success: true,
      data: { user: { name: 'Alice' }, csrfToken: 'csrf-token' },
    })
  })
})
