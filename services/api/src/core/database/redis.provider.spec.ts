import type { ConfigService } from '@nestjs/config'
import type { PinoLogger } from 'nestjs-pino'
import { createClient } from 'redis'
import { describe, expect, it, vi } from 'vitest'

import { redisProvider } from './redis.provider.js'

vi.mock('redis', () => ({ createClient: vi.fn() }))

describe('redisProvider', () => {
  it('creates and connects a redis client and logs', async () => {
    const connect = vi.fn().mockResolvedValue(undefined)
    const client = { connect }
    vi.mocked(createClient).mockReturnValue(client as never)
    const config = { getOrThrow: () => 'redis://localhost:6379' } as unknown as ConfigService
    const info = vi.fn()
    const logger = { info } as unknown as PinoLogger

    const result = await redisProvider.useFactory(config, logger)

    expect(vi.mocked(createClient).mock.calls[0]).toEqual([{ url: 'redis://localhost:6379' }])
    expect(connect).toHaveBeenCalledTimes(1)
    expect(info).toHaveBeenCalledWith('[REDIS_STARTED]')
    expect(result).toBe(client)
  })
})
