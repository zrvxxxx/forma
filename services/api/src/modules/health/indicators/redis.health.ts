import { Injectable, Inject } from '@nestjs/common';
import { HealthIndicatorService } from '@nestjs/terminus';
import { type RedisClientType } from 'redis';

import { REDIS_CLIENT } from '#database/redis.provider.js';

@Injectable()
export class RedisHealthIndicator {
  constructor(
    private readonly healthIndicatorService: HealthIndicatorService,
    @Inject(REDIS_CLIENT) private readonly redis: RedisClientType,
  ) {}

  async isHealthy(key: string) {
    const indicator = this.healthIndicatorService.check(key);

    try {
      if (!this.redis.isOpen) {
        return indicator.down({ message: 'Redis client is not connected' });
      }

      const response = await this.redis.ping();

      if (response === 'PONG') {
        return indicator.up();
      }

      return indicator.down({ message: `Unexpected ping response: ${response}` });
    } catch (error) {
      return indicator.down({
        message: error instanceof Error ? error.message : 'Redis health check failed',
      });
    }
  }
}

