import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common'

@Injectable()
export class SessionAuthGuard implements CanActivate {
  canActivate(ctx: ExecutionContext): boolean {
    const req: { session: { userId?: string } } = ctx.switchToHttp().getRequest()
    if (!req.session?.userId) {
      throw new UnauthorizedException('сессия отсутствует')
    }
    return true
  }
}
