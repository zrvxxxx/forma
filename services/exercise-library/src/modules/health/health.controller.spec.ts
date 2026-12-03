import type { HealthCheckService } from '@nestjs/terminus';
import { describe, expect, it, vi } from 'vitest';

import { HealthController } from './health.controller.js';
import type { PostgresHealthIndicator } from './postgres.health.js';

describe('HealthController', () => {
  it('checks the postgres indicator', async () => {
    const isHealthy = vi.fn().mockResolvedValue({ postgres: { status: 'up' } });
    const check = vi.fn((indicators: (() => unknown)[]) => indicators);
    const health = { check } as unknown as HealthCheckService;
    const controller = new HealthController(health, {
      isHealthy,
    } as unknown as PostgresHealthIndicator);

    void controller.check();

    expect(check).toHaveBeenCalledTimes(1);
    const indicators = check.mock.calls[0][0];
    expect(indicators).toHaveLength(1);

    await indicators[0]();

    expect(isHealthy).toHaveBeenCalledWith('postgres');
  });
});
