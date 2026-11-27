import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Observable } from 'rxjs';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(private readonly config: ConfigService) {}

  canActivate(
    ctx: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const req = ctx.switchToHttp().getRequest();
    const secret = this.config.getOrThrow<string>('SECRET_SERVICE_KEY');

    if (req.headers['x-secret-key'] !== secret) {
      throw new UnauthorizedException('secret key is missing');
    }

    return true;
  }
}
