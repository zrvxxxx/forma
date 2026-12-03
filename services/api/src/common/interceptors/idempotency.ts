import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  ConflictException,
  Inject,
  BadRequestException,
} from '@nestjs/common'
import { type RedisClientType } from 'redis'
import { defer, Observable, of } from 'rxjs'
import { catchError, mergeMap } from 'rxjs/operators'

import { REDIS_CLIENT } from '#database/redis.provider.js'

@Injectable()
export class IdempotencyInterceptor implements NestInterceptor {
  constructor(@Inject(REDIS_CLIENT) private readonly redis: RedisClientType) {}

  async intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest()
    const key = request.headers['idempotency-key']

    if (!key) {
      throw new BadRequestException('Заголовок Idempotency-Key обязателен для этого запроса')
    }

    const redisKey = `idempotency:${key}`

    const isLocked = await this.redis.set(redisKey, 'IN_PROGRESS', {
      EX: 30,
      NX: true,
    })

    if (!isLocked) {
      const cached = await this.redis.get(redisKey)

      if (cached === 'IN_PROGRESS') {
        throw new ConflictException('Запрос с этим ключом уже обрабатывается')
      }

      if (cached) {
        return of(JSON.parse(cached))
      }
    }

    return next.handle().pipe(
      mergeMap(async (responseBody: unknown) => {
        await this.redis.set(redisKey, JSON.stringify(responseBody), {
          EX: 86400,
        })
        return responseBody
      }),
      catchError((err: unknown) =>
        defer(async () => {
          await this.redis.del(redisKey)
          throw err
        }),
      ),
    )
  }
}
