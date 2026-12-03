import { UnauthorizedException } from '@nestjs/common';
import type { ExecutionContext } from '@nestjs/common';
import type { ConfigService } from '@nestjs/config';
import { describe, expect, it } from 'vitest';

import { ApiKeyGuard } from './api-key.js';

const config = { getOrThrow: () => 'secret' } as unknown as ConfigService;

const contextWith = (headers: Record<string, string>) =>
  ({
    switchToHttp: () => ({ getRequest: () => ({ headers }) }),
  }) as unknown as ExecutionContext;

describe('ApiKeyGuard', () => {
  it('allows a request with the matching secret key', () => {
    const guard = new ApiKeyGuard(config);

    expect(guard.canActivate(contextWith({ 'x-secret-key': 'secret' }))).toBe(
      true,
    );
  });

  it('rejects a request with a wrong key', () => {
    const guard = new ApiKeyGuard(config);

    expect(() =>
      guard.canActivate(contextWith({ 'x-secret-key': 'wrong' })),
    ).toThrow(UnauthorizedException);
  });

  it('rejects a request without a key', () => {
    const guard = new ApiKeyGuard(config);

    expect(() => guard.canActivate(contextWith({}))).toThrow(
      UnauthorizedException,
    );
  });
});
