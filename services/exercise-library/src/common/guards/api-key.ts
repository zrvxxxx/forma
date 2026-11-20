import { CanActivate, ExecutionContext, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Observable } from "rxjs";

export class ApiKeyGuard implements CanActivate {
  constructor(private readonly config: ConfigService) {}

  canActivate(ctx: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
    const req = ctx.switchToHttp().getRequest()
    const secret = this.config.getOrThrow<string>('SECRET_SERVICE_KEY')

    if (req.headers['x-secret-key'] !== secret) {
      throw new UnauthorizedException()
    }
      
    return true
  }
}
