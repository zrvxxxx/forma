import { CanActivate, ExecutionContext } from '@nestjs/common'

import { UserUnauthorizedException } from '../exceptions/user-unauthorized.js'

export class SessionAuthGuard implements CanActivate {
  canActivate(ctx: ExecutionContext): boolean {
    const req: { session: { userId?: string } } = ctx.switchToHttp().getRequest()
    if (!req.session?.userId) {
      throw new UserUnauthorizedException('сессия отсутствует')
    }
    return true
  }
}
