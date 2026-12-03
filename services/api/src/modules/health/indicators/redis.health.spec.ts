import type { HealthIndicatorService } from '@nestjs/terminus'
import type { RedisClientType } from 'redis'
import { describe, expect, it, vi } from 'vitest'

import { RedisHealthIndicator } from './redis.health.js'

const makeIndicator = () => {
  const up = vi.fn(() => ({ redis: { status: 'up' } }))
  const down = vi.fn((data: unknown) => ({
    redis: { status: 'down', ...(data as object) },
  }))
  const service = {
    check: vi.fn(() => ({ up, down })),
  } as unknown as HealthIndicatorService

  return { up, down, service }
}

const makeRedis = (overrides: Partial<RedisClientType> = {}) =>
  ({ isOpen: true, ping: vi.fn(), ...overrides }) as unknown as RedisClientType

describe('RedisHealthIndicator', () => {
  it('reports down when the client is not connected', async () => {
    const { down, service } = makeIndicator()
    const ping = vi.fn()
    const health = new RedisHealthIndicator(service, makeRedis({ isOpen: false, ping }))

    await expect(health.isHealthy('redis')).resolves.toEqual({
      redis: { status: 'down', message: 'Redis client is not connected' },
    })
    expect(down).toHaveBeenCalledWith({ message: 'Redis client is not connected' })
    expect(ping).not.toHaveBeenCalled()
  })

  it('reports up on PONG', async () => {
    const { service } = makeIndicator()
    const health = new RedisHealthIndicator(
      service,
      makeRedis({ ping: vi.fn().mockResolvedValue('PONG') }),
    )

    await expect(health.isHealthy('redis')).resolves.toEqual({ redis: { status: 'up' } })
  })

  it('reports down on an unexpected ping response', async () => {
    const { down, service } = makeIndicator()
    const health = new RedisHealthIndicator(
      service,
      makeRedis({ ping: vi.fn().mockResolvedValue('NOPE') }),
    )

    await expect(health.isHealthy('redis')).resolves.toEqual({
      redis: { status: 'down', message: 'Unexpected ping response: NOPE' },
    })
    expect(down).toHaveBeenCalledWith({
      message: 'Unexpected ping response: NOPE',
    })
  })

  it('reports the error message when ping throws', async () => {
    const { service } = makeIndicator()
    const health = new RedisHealthIndicator(
      service,
      makeRedis({ ping: vi.fn().mockRejectedValue(new Error('timeout')) }),
    )

    await expect(health.isHealthy('redis')).resolves.toEqual({
      redis: { status: 'down', message: 'timeout' },
    })
  })

  it('reports a generic message when ping throws a non-error', async () => {
    const { service } = makeIndicator()
    const health = new RedisHealthIndicator(
      service,
      makeRedis({ ping: vi.fn().mockRejectedValue('oops') }),
    )

    await expect(health.isHealthy('redis')).resolves.toEqual({
      redis: { status: 'down', message: 'Redis health check failed' },
    })
  })
})
