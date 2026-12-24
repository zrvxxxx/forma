import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  SetMetadata,
} from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { tap } from 'rxjs/operators'

const HTTP_CACHE = 'httpCache'

export const HttpCache = (seconds: number) => SetMetadata(HTTP_CACHE, seconds)

@Injectable()
export class HttpCacheInterceptor implements NestInterceptor {
  constructor(private readonly reflector: Reflector) {}

  intercept(context: ExecutionContext, next: CallHandler) {
    const seconds = this.reflector.get<number>(HTTP_CACHE, context.getHandler())
    if (!seconds) {
      return next.handle()
    }

    const res = context.switchToHttp().getResponse()

    return next
      .handle()
      .pipe(tap(() => res.header('Cache-Control', `private, max-age=${seconds}`) as unknown))
  }
}
