import type { PinoLogger } from 'nestjs-pino';
import type { Pool } from 'pg';
import { describe, expect, it, vi } from 'vitest';

import { DatabaseShutdown } from './database.shutdown.js';

const makeLogger = () => {
  const info = vi.fn();
  const error = vi.fn();

  return { info, error, logger: { info, error } as unknown as PinoLogger };
};

const makePool = () => {
  const end = vi.fn().mockResolvedValue(undefined);

  return { end, pool: { end } as unknown as Pool };
};

describe('DatabaseShutdown', () => {
  it('closes the pool and logs success', async () => {
    const { end, pool } = makePool();
    const { info, logger } = makeLogger();
    const shutdown = new DatabaseShutdown(pool, logger);

    await shutdown.onApplicationShutdown('SIGTERM');

    expect(end).toHaveBeenCalledTimes(1);
    expect(info).toHaveBeenCalledWith('[DATABASE_SHUTDOWN] signal=SIGTERM');
    expect(info).toHaveBeenCalledWith('[POSTGRES_CLOSED]');
  });

  it('logs an error when closing the pool fails', async () => {
    const error = new Error('close failed');
    const end = vi.fn().mockRejectedValue(error);
    const pool = { end } as unknown as Pool;
    const { error: logError, logger } = makeLogger();
    const shutdown = new DatabaseShutdown(pool, logger);

    await shutdown.onApplicationShutdown();

    expect(logError).toHaveBeenCalledWith(
      { err: error },
      '[POSTGRES_CLOSE_FAILED]',
    );
  });
});
