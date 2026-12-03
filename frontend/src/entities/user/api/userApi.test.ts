import { afterEach, describe, expect, it, vi } from 'vitest'

import userApi from './userApi'

describe('userApi', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
  })

  it('fetches /auth/me with the given options', async () => {
    vi.stubEnv('API_URL', 'http://api')
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    const options: RequestInit = { cache: 'no-store' }

    await userApi.me(options)

    expect(fetchMock).toHaveBeenCalledWith('http://api/auth/me', options)
  })
})
