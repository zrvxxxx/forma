import { Inject, Injectable, OnApplicationShutdown } from '@nestjs/common'
import { PinoLogger } from 'nestjs-pino'
import { Pool } from 'pg'
import { type RedisClientType } from 'redis'

import { POSTGRES_POOL } from './postgres.provider.js'
import { REDIS_CLIENT } from './redis.provider.js'

@Injectable()
export class DatabaseShutdown implements OnApplicationShutdown {
  constructor(
    @Inject(POSTGRES_POOL) private readonly pool: Pool,
    @Inject(REDIS_CLIENT) private readonly redis: RedisClientType,
    private readonly logger: PinoLogger,
  ) {}

  async onApplicationShutdown(signal?: string) {
    this.logger.info(`[DATABASE_SHUTDOWN] signal=${signal}`)

    let timer: NodeJS.Timeout | undefined
    try {
      await Promise.race([
        this.redis.close(),
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => reject(new Error('redis close timeout')), 3000)
        }),
      ])
      this.logger.info('[REDIS_CLOSED]')
    } catch (err) {
      this.logger.warn({ err }, '[REDIS_FORCE_DESTROY]')
      this.redis.destroy()
    } finally {
      clearTimeout(timer)
    }

    try {
      await this.pool.end()
      this.logger.info('[POSTGRES_CLOSED]')
    } catch (err) {
      this.logger.error({ err }, '[POSTGRES_CLOSE_FAILED]')
    }
  }
}
