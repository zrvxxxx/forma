import { UnauthorizedException } from '@nestjs/common'
import type { ExecutionContext } from '@nestjs/common'
import { describe, expect, it } from 'vitest'

import { SessionAuthGuard } from './session-auth.js'

const contextWith = (session: unknown) =>
  ({
    switchToHttp: () => ({ getRequest: () => ({ session }) }),
  }) as unknown as ExecutionContext

describe('SessionAuthGuard', () => {
  it('allows a request with a userId in the session', () => {
    const guard = new SessionAuthGuard()

    expect(guard.canActivate(contextWith({ userId: 'user-1' }))).toBe(true)
  })

  it('rejects a request without a session', () => {
    const guard = new SessionAuthGuard()

    expect(() => guard.canActivate(contextWith(undefined))).toThrow(UnauthorizedException)
  })

  it('rejects a session without a userId', () => {
    const guard = new SessionAuthGuard()

    expect(() => guard.canActivate(contextWith({}))).toThrow(UnauthorizedException)
  })
})
