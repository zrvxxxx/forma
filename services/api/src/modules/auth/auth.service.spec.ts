import { PinoLogger } from 'nestjs-pino'
import { describe, expect, it, vi } from 'vitest'

import type { UsersService } from '../users/users.service.js'

import { AuthService } from './auth.service.js'

const usersServiceMock = {
  existsByName: vi.fn(),
  create: vi.fn(),
  findByName: vi.fn(),
}

const passwordServiceMock = {
  hash: vi.fn(),
  verify: vi.fn(),
}

const pinoMock = {
  warn: vi.fn(),
  error: vi.fn(),
  info: vi.fn(),
}

describe('AuthService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('registers a new user when the name is free', async () => {
    const service = new AuthService(
      usersServiceMock as unknown as UsersService,
      passwordServiceMock,
      pinoMock as unknown as PinoLogger,
    )

    usersServiceMock.existsByName.mockResolvedValue(false)
    passwordServiceMock.hash.mockResolvedValue('hashed-password')
    usersServiceMock.create.mockResolvedValue({ id: '1', name: 'Alice' })

    const result = await service.register({
      name: 'Alice',
      password: 'secret123',
      confirmPassword: 'secret123',
    })

    expect(usersServiceMock.existsByName).toHaveBeenCalledWith('Alice')
    expect(passwordServiceMock.hash).toHaveBeenCalledWith('secret123')
    expect(usersServiceMock.create).toHaveBeenCalledWith({
      name: 'Alice',
      password: 'hashed-password',
    })
    expect(result).toEqual({ id: '1', name: 'Alice' })
  })

  it('throws UserAlreadyExistsException when the name is taken', async () => {
    const service = new AuthService(
      usersServiceMock as unknown as UsersService,
      passwordServiceMock,
      pinoMock as unknown as PinoLogger,
    )

    usersServiceMock.existsByName.mockResolvedValue(true)

    await expect(
      service.register({
        name: 'Alice',
        password: 'secret123',
        confirmPassword: 'secret123',
      }),
    ).rejects.toThrow()

    expect(passwordServiceMock.hash).not.toHaveBeenCalled()
    expect(usersServiceMock.create).not.toHaveBeenCalled()
  })

  it('logs in a user with valid credentials', async () => {
    const service = new AuthService(
      usersServiceMock as unknown as UsersService,
      passwordServiceMock,
      pinoMock as unknown as PinoLogger,
    )

    usersServiceMock.findByName.mockResolvedValue({
      id: '1',
      name: 'Alice',
      password: 'hashed-password',
    })
    passwordServiceMock.verify.mockResolvedValue(true)

    const result = await service.login({
      login: 'Alice',
      password: 'secret123',
    })

    expect(usersServiceMock.findByName).toHaveBeenCalledWith('Alice')
    expect(passwordServiceMock.verify).toHaveBeenCalledWith('hashed-password', 'secret123')
    expect(result).toEqual({ id: '1', name: 'Alice' })
  })

  it('throws UserUnauthorizedException when the user does not exist', async () => {
    const service = new AuthService(
      usersServiceMock as unknown as UsersService,
      passwordServiceMock,
      pinoMock as unknown as PinoLogger,
    )

    usersServiceMock.findByName.mockResolvedValue(null)

    await expect(service.login({ login: 'Nobody', password: 'secret123' })).rejects.toThrow()

    expect(passwordServiceMock.verify).toHaveBeenCalledWith(expect.any(String), 'secret123')
  })

  it('throws UserUnauthorizedException when the password is invalid', async () => {
    const service = new AuthService(
      usersServiceMock as unknown as UsersService,
      passwordServiceMock,
      pinoMock as unknown as PinoLogger,
    )

    usersServiceMock.findByName.mockResolvedValue({
      id: '1',
      name: 'Alice',
      password: 'hashed-password',
    })
    passwordServiceMock.verify.mockResolvedValue(false)

    await expect(service.login({ login: 'Alice', password: 'wrong' })).rejects.toThrow()
  })
})
