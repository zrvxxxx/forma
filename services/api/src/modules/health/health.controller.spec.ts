import type { HealthCheckService } from '@nestjs/terminus'
import { describe, expect, it, vi } from 'vitest'

import { HealthController } from './health.controller.js'
import type { PostgresHealthIndicator } from './indicators/postgres.health.js'
import type { RedisHealthIndicator } from './indicators/redis.health.js'

describe('HealthController', () => {
  it('checks postgres and redis indicators', async () => {
    const postgresHealthy = vi.fn().mockResolvedValue({ postgres: { status: 'up' } })
    const redisHealthy = vi.fn().mockResolvedValue({ redis: { status: 'up' } })
    const postgres = { isHealthy: postgresHealthy }
    const redis = { isHealthy: redisHealthy }
    const check = vi.fn((indicators: (() => unknown)[]) => indicators)
    const health = { check } as unknown as HealthCheckService
    const controller = new HealthController(
      health,
      postgres as unknown as PostgresHealthIndicator,
      redis as unknown as RedisHealthIndicator,
    )

    void controller.check()

    expect(check).toHaveBeenCalledTimes(1)
    const indicators = check.mock.calls[0][0]
    expect(indicators).toHaveLength(2)

    await indicators[0]()
    await indicators[1]()

    expect(postgresHealthy).toHaveBeenCalledWith('postgres')
    expect(redisHealthy).toHaveBeenCalledWith('redis')
  })
})
