import { ConfigService } from '@nestjs/config';
import { PinoLogger } from 'nestjs-pino';
import { Pool } from 'pg';

export const POSTGRES_POOL = 'POSTGRES_POOL';

export const postgresProvider = {
  provide: POSTGRES_POOL,
  useFactory: async (configService: ConfigService, logger: PinoLogger) => {
    const pool = new Pool({
      connectionString: configService.getOrThrow<string>('POSTGRES_URL'),
    });

    await pool.query('SELECT NOW()');
    logger.info('[POSTGRES_STARTED]');

    return pool;
  },
  inject: [ConfigService, PinoLogger],
};
