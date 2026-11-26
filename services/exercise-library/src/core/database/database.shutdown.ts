import { Inject, Injectable, OnApplicationShutdown } from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';
import { Pool } from 'pg';

import { POSTGRES_POOL } from './postgres.provider.js';

@Injectable()
export class DatabaseShutdown implements OnApplicationShutdown {
  constructor(
    @Inject(POSTGRES_POOL) private readonly pool: Pool,
    private readonly logger: PinoLogger,
  ) {}

  async onApplicationShutdown(signal?: string) {
    this.logger.info(`[DATABASE_SHUTDOWN] signal=${signal}`);

    try {
      await this.pool.end();
      this.logger.info('[POSTGRES_CLOSED]');
    } catch (err) {
      this.logger.error({ err }, '[POSTGRES_CLOSE_FAILED]');
    }
  }
}
