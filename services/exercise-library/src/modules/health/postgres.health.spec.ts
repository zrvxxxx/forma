import type { HealthIndicatorService } from '@nestjs/terminus';
import type { Pool } from 'pg';
import { describe, expect, it, vi } from 'vitest';

import { PostgresHealthIndicator } from './postgres.health.js';

const makeIndicator = () => {
  const up = vi.fn(() => ({ postgres: { status: 'up' } }));
  const down = vi.fn((data: unknown) => ({
    postgres: { status: 'down', ...(data as object) },
  }));
  const check = vi.fn(() => ({ up, down }));
  const service = { check } as unknown as HealthIndicatorService;

  return { up, down, check, service };
};

describe('PostgresHealthIndicator', () => {
  it('reports up when the database responds', async () => {
    const { up, check, service } = makeIndicator();
    const query = vi.fn().mockResolvedValue({});
    const health = new PostgresHealthIndicator(service, {
      query,
    } as unknown as Pool);

    await expect(health.isHealthy('postgres')).resolves.toEqual({
      postgres: { status: 'up' },
    });
    expect(check).toHaveBeenCalledWith('postgres');
    expect(query).toHaveBeenCalledWith('SELECT 1');
    expect(up).toHaveBeenCalled();
  });

  it('reports down when the database throws', async () => {
    const { down, service } = makeIndicator();
    const query = vi.fn().mockRejectedValue(new Error('down'));
    const health = new PostgresHealthIndicator(service, {
      query,
    } as unknown as Pool);

    await expect(health.isHealthy('postgres')).resolves.toEqual({
      postgres: { status: 'down', message: 'База не отвечает' },
    });
    expect(down).toHaveBeenCalledWith({ message: 'База не отвечает' });
  });
});
