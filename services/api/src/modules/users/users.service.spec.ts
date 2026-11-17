import { describe, expect, it, vi } from 'vitest'

import type { UsersRepository } from './users.repository.js'
import { UsersService } from './users.service.js'

const repositoryMock = {
  getById: vi.fn(),
  create: vi.fn(),
  existsByName: vi.fn(),
  findByName: vi.fn(),
}

describe('UsersService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('getById delegates to the repository', async () => {
    const service = new UsersService(repositoryMock as unknown as UsersRepository)

    repositoryMock.getById.mockResolvedValue({ name: 'Alice' })

    const result = await service.getById('1')

    expect(repositoryMock.getById).toHaveBeenCalledWith('1')
    expect(result).toEqual({ name: 'Alice' })
  })

  it('create delegates to the repository', async () => {
    const service = new UsersService(repositoryMock as unknown as UsersRepository)

    repositoryMock.create.mockResolvedValue({ name: 'Alice', id: '1' })

    const result = await service.create({ name: 'Alice', password: 'secret123' })

    expect(repositoryMock.create).toHaveBeenCalledWith({ name: 'Alice', password: 'secret123' })
    expect(result).toEqual({ name: 'Alice', id: '1' })
  })

  it('existsByName delegates to the repository', async () => {
    const service = new UsersService(repositoryMock as unknown as UsersRepository)

    repositoryMock.existsByName.mockResolvedValue(true)

    const result = await service.existsByName('Alice')

    expect(repositoryMock.existsByName).toHaveBeenCalledWith('Alice')
    expect(result).toBe(true)
  })

  it('findByName delegates to the repository', async () => {
    const service = new UsersService(repositoryMock as unknown as UsersRepository)

    repositoryMock.findByName.mockResolvedValue({ id: '1', name: 'Alice', password: 'hash' })

    const result = await service.findByName('Alice')

    expect(repositoryMock.findByName).toHaveBeenCalledWith('Alice')
    expect(result).toEqual({ id: '1', name: 'Alice', password: 'hash' })
  })

  it('findByName returns null when user is not found', async () => {
    const service = new UsersService(repositoryMock as unknown as UsersRepository)

    repositoryMock.findByName.mockResolvedValue(null)

    const result = await service.findByName('Nobody')

    expect(result).toBeNull()
  })
})
