import { beforeEach, describe, expect, it, vi } from 'vitest'

import requestConfig from './request'

const { cookies } = vi.hoisted(() => ({ cookies: vi.fn() }))

vi.mock('next/headers', () => ({ cookies }))
vi.mock('next-intl/server', () => ({ getRequestConfig: (fn: unknown) => fn }))

const load = requestConfig as unknown as () => Promise<{
  locale: string
  messages: Record<string, unknown>
}>

describe('i18n request config', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('uses the NEXT_LOCALE cookie', async () => {
    cookies.mockResolvedValue({ get: () => ({ value: 'ru' }) })

    const config = await load()

    expect(config.locale).toBe('ru')
    expect(config.messages).toBeTypeOf('object')
  })

  it('falls back to the default locale without a cookie', async () => {
    cookies.mockResolvedValue({ get: () => undefined })

    const config = await load()

    expect(config.locale).toBe('en')
  })
})
