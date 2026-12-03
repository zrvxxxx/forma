import { describe, expect, it, vi } from 'vitest'

import api from '@/shared/api/api'

import login from './login'

vi.mock('@/shared/api/api', () => ({ default: vi.fn() }))

const apiMock = vi.mocked(api)

describe('login', () => {
  it('posts the credentials', async () => {
    const data = { login: 'Alice', password: 'secret' }

    await login(data)

    expect(apiMock).toHaveBeenCalledWith('auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  })
})
