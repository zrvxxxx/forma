import type { ConfigService } from '@nestjs/config';
import type { PinoLogger } from 'nestjs-pino';
import { Pool } from 'pg';
import { describe, expect, it, vi } from 'vitest';

import { postgresProvider } from './postgres.provider.js';

vi.mock('pg', () => ({ Pool: vi.fn() }));

describe('postgresProvider', () => {
  it('creates a pool, checks the connection and logs', async () => {
    const queryFn = vi.fn().mockResolvedValue({});
    vi.mocked(Pool).mockImplementation(
      class {
        query = queryFn;
      } as unknown as typeof Pool,
    );
    const config = {
      getOrThrow: () => 'postgres://user:pass@localhost:5432/db',
    } as unknown as ConfigService;
    const info = vi.fn();
    const logger = { info } as unknown as PinoLogger;

    const result = await postgresProvider.useFactory(config, logger);

    expect(vi.mocked(Pool).mock.calls[0]).toEqual([
      { connectionString: 'postgres://user:pass@localhost:5432/db' },
    ]);
    expect(queryFn).toHaveBeenCalledWith('SELECT NOW()');
    expect(info).toHaveBeenCalledWith('[POSTGRES_STARTED]');
    expect(result).toHaveProperty('query', queryFn);
  });
});
