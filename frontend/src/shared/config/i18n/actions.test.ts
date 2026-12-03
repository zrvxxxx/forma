import { beforeEach, describe, expect, it, vi } from 'vitest'

import { setUserLocale } from './actions'

const { cookies } = vi.hoisted(() => ({ cookies: vi.fn() }))

vi.mock('next/headers', () => ({ cookies }))

const set = vi.fn()

describe('setUserLocale', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    cookies.mockResolvedValue({ set })
  })

  it('sets the locale cookie for a supported locale', async () => {
    await setUserLocale('ru')

    expect(set).toHaveBeenCalledWith('NEXT_LOCALE', 'ru', {
      path: '/',
      maxAge: 60 * 60 * 24 * 365,
      sameSite: 'lax',
    })
  })

  it('ignores an unsupported locale', async () => {
    await setUserLocale('fr' as never)

    expect(set).not.toHaveBeenCalled()
  })
})
