import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Observable } from "rxjs";

import { InvalidKeyException } from "../exceptions/invalid-key.js";

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(private readonly config: ConfigService) {}

  canActivate(ctx: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
    const req = ctx.switchToHttp().getRequest()
    const secret = this.config.getOrThrow<string>('SECRET_SERVICE_KEY')

    if (req.headers['x-secret-key'] !== secret) {
      throw new InvalidKeyException()
    }
      
    return true
  }
}
