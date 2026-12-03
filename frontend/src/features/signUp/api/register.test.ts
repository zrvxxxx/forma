import { describe, expect, it, vi } from 'vitest'

import api from '@/shared/api/api'

import register from './register'

vi.mock('@/shared/api/api', () => ({ default: vi.fn() }))

const apiMock = vi.mocked(api)

describe('register', () => {
  it('posts the credentials with the idempotency key', async () => {
    const data = { name: 'Alice', password: 'secret' }

    await register(data, 'key-1')

    expect(apiMock).toHaveBeenCalledWith('auth/register', {
      method: 'POST',
      headers: { 'idempotency-key': 'key-1' },
      body: JSON.stringify(data),
    })
  })
})
