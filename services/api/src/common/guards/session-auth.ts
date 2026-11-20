import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common'

import { UserUnauthorizedException } from '../exceptions/user-unauthorized.js'

@Injectable()
export class SessionAuthGuard implements CanActivate {
  canActivate(ctx: ExecutionContext): boolean {
    const req: { session: { userId?: string } } = ctx.switchToHttp().getRequest()
    if (!req.session?.userId) {
      throw new UserUnauthorizedException('сессия отсутствует')
    }
    return true
  }
}
