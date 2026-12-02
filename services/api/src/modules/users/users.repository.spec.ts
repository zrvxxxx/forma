import type { Pool } from 'pg'
import { describe, expect, it, vi } from 'vitest'

import { UsersRepository } from './users.repository.js'

const makeRepository = (query: ReturnType<typeof vi.fn>) =>
  new UsersRepository({ query } as unknown as Pool)

describe('UsersRepository', () => {
  it('getById queries by id and returns the first row', async () => {
    const query = vi.fn().mockResolvedValue({ rows: [{ name: 'Alice' }] })
    const repository = makeRepository(query)

    await expect(repository.getById('user-1')).resolves.toEqual({ name: 'Alice' })
    expect(query).toHaveBeenCalledWith('SELECT name FROM users WHERE id = $1 LIMIT 1', ['user-1'])
  })

  it('create inserts a user and returns it', async () => {
    const query = vi.fn().mockResolvedValue({ rows: [{ name: 'Alice', id: '1' }] })
    const repository = makeRepository(query)

    await expect(repository.create({ name: 'Alice', password: 'hash' })).resolves.toEqual({
      name: 'Alice',
      id: '1',
    })
    expect(query).toHaveBeenCalledWith(
      'INSERT INTO users (name, password) VALUES ($1, $2) RETURNING name, id',
      ['Alice', 'hash'],
    )
  })

  it('existsByName returns the boolean from the query', async () => {
    const query = vi.fn().mockResolvedValue({ rows: [{ exists: true }] })
    const repository = makeRepository(query)

    await expect(repository.existsByName('Alice')).resolves.toBe(true)
    expect(query).toHaveBeenCalledWith('SELECT EXISTS (SELECT 1 FROM users WHERE name = $1)', [
      'Alice',
    ])
  })

  it('findByName returns the first row', async () => {
    const query = vi
      .fn()
      .mockResolvedValue({ rows: [{ id: '1', name: 'Alice', password: 'hash' }] })
    const repository = makeRepository(query)

    await expect(repository.findByName('Alice')).resolves.toEqual({
      id: '1',
      name: 'Alice',
      password: 'hash',
    })
  })

  it('findByName returns null when there is no row', async () => {
    const query = vi.fn().mockResolvedValue({ rows: [] })
    const repository = makeRepository(query)

    await expect(repository.findByName('Nobody')).resolves.toBeNull()
  })
})
