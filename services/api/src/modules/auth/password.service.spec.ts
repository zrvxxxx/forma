import * as argon2 from 'argon2'
import { describe, expect, it, vi } from 'vitest'

import { PasswordService } from './password.service.js'

vi.mock('argon2', async (importOriginal) => {
  const actual = await importOriginal<typeof import('argon2')>()
  return {
    ...actual,
    hash: vi.fn((password: string) => Promise.resolve(`hashed:${password}`)),
    verify: vi.fn(
      (hash: string, password: string) => Promise.resolve(hash === `hashed:${password}`),
    ),
  }
})

describe('PasswordService', () => {
  it('hashes a password using argon2', async () => {
    const service = new PasswordService()

    const result = await service.hash('secret123')

    expect(argon2.hash).toHaveBeenCalledWith('secret123', {
      type: argon2.argon2id,
      memoryCost: 19456,
      timeCost: 2,
      parallelism: 1,
    })
    expect(result).toBe('hashed:secret123')
  })

  it('verifies a correct password', async () => {
    const service = new PasswordService()

    const result = await service.verify('hashed:secret123', 'secret123')

    expect(argon2.verify).toHaveBeenCalledWith('hashed:secret123', 'secret123')
    expect(result).toBe(true)
  })

  it('rejects an incorrect password', async () => {
    const service = new PasswordService()

    const result = await service.verify('hashed:other', 'secret123')

    expect(result).toBe(false)
  })
})
