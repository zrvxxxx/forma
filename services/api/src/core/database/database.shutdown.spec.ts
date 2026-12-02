import type { PinoLogger } from 'nestjs-pino'
import type { Pool } from 'pg'
import type { RedisClientType } from 'redis'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { DatabaseShutdown } from './database.shutdown.js'

const makeLogger = () => {
  const info = vi.fn()
  const warn = vi.fn()
  const error = vi.fn()

  return { info, warn, error, logger: { info, warn, error } as unknown as PinoLogger }
}

const makeRedis = () => {
  const close = vi.fn().mockResolvedValue(undefined)
  const destroy = vi.fn()

  return { close, destroy, redis: { close, destroy } as unknown as RedisClientType }
}

const makePool = () => {
  const end = vi.fn().mockResolvedValue(undefined)

  return { end, pool: { end } as unknown as Pool }
}

describe('DatabaseShutdown', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('closes redis and postgres and logs success', async () => {
    const { close, destroy, redis } = makeRedis()
    const { end, pool } = makePool()
    const { info, logger } = makeLogger()
    const shutdown = new DatabaseShutdown(pool, redis, logger)

    await shutdown.onApplicationShutdown('SIGTERM')

    expect(close).toHaveBeenCalledTimes(1)
    expect(end).toHaveBeenCalledTimes(1)
    expect(info).toHaveBeenCalledWith('[DATABASE_SHUTDOWN] signal=SIGTERM')
    expect(info).toHaveBeenCalledWith('[REDIS_CLOSED]')
    expect(info).toHaveBeenCalledWith('[POSTGRES_CLOSED]')
    expect(destroy).not.toHaveBeenCalled()
  })

  it('destroys redis when closing fails and still closes postgres', async () => {
    const error = new Error('redis close failed')
    const { redis } = makeRedis()
    const close = vi.fn().mockRejectedValue(error)
    const destroy = vi.fn()
    Object.assign(redis, { close, destroy })
    const { end, pool } = makePool()
    const { warn, logger } = makeLogger()
    const shutdown = new DatabaseShutdown(pool, redis, logger)

    await shutdown.onApplicationShutdown()

    expect(warn).toHaveBeenCalledWith({ err: error }, '[REDIS_FORCE_DESTROY]')
    expect(destroy).toHaveBeenCalledTimes(1)
    expect(end).toHaveBeenCalledTimes(1)
  })

  it('destroys redis when closing times out', async () => {
    vi.useFakeTimers()
    const { redis } = makeRedis()
    const close = vi.fn(() => new Promise<void>(() => undefined))
    const destroy = vi.fn()
    Object.assign(redis, { close, destroy })
    const { end, pool } = makePool()
    const { logger } = makeLogger()
    const shutdown = new DatabaseShutdown(pool, redis, logger)

    const shutdownPromise = shutdown.onApplicationShutdown()
    await vi.advanceTimersByTimeAsync(3000)
    await shutdownPromise

    expect(destroy).toHaveBeenCalledTimes(1)
    expect(end).toHaveBeenCalledTimes(1)
  })

  it('logs an error when closing postgres fails', async () => {
    const error = new Error('close failed')
    const { redis } = makeRedis()
    const { pool } = makePool()
    const end = vi.fn().mockRejectedValue(error)
    Object.assign(pool, { end })
    const { error: logError, logger } = makeLogger()
    const shutdown = new DatabaseShutdown(pool, redis, logger)

    await shutdown.onApplicationShutdown()

    expect(logError).toHaveBeenCalledWith({ err: error }, '[POSTGRES_CLOSE_FAILED]')
  })
})
