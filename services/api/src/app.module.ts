import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core'
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler'
import { ClsModule } from 'nestjs-cls'
import { LoggerModule } from 'nestjs-pino'
import { ZodValidationPipe } from 'nestjs-zod'

import { RejectNullBytesPipe } from '#pipes/reject-null-bytes.js'

import { CommonModule } from './common/common.module.js'
import { validateEnv } from './common/config/env.js'
import { AllExceptionsFilter } from './common/filters/all-exceptions.js'
import { HttpCacheInterceptor } from './common/interceptors/http-cache.js'
import { resolveReqId } from './common/utils/request-id.js'
import { CacheModule } from './core/cache/cache.module.js'
import { CoreModule } from './core/core.module.js'
import { AuthModule } from './modules/auth/auth.module.js'
import { ExercisesModule } from './modules/exercises/exercises.module.js'
import { HealthModule } from './modules/health/health.module.js'
import { UsersModule } from './modules/users/users.module.js'
import { WorkoutsModule } from './modules/workouts/workouts.module.js'

@Module({
  imports: [
    ThrottlerModule.forRoot({
      throttlers: [{ ttl: 60_000, limit: 100 }],
    }),
    ClsModule.forRoot({
      global: true,
      middleware: {
        mount: true,
        generateId: true,
        idGenerator: (req) => resolveReqId(req),
      },
    }),
    LoggerModule.forRoot({
      pinoHttp: {
        genReqId: (req, res) => {
          const id = resolveReqId(req)
          res.setHeader('x-request-id', id)
          return id
        },
        level: process.env.NODE_ENV !== 'production' ? 'debug' : 'info',
        redact: ['req.headers.cookie', 'req.body.password'],
        transport: process.env.NODE_ENV !== 'production' ? { target: 'pino-pretty' } : undefined,
      },
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv,
      cache: true,
    }),
    CoreModule,
    CommonModule,
    HealthModule,
    CacheModule,
    AuthModule,
    UsersModule,
    WorkoutsModule,
    ExercisesModule,
  ],
  controllers: [],
  providers: [
    { provide: APP_PIPE, useClass: RejectNullBytesPipe },
    { provide: APP_PIPE, useClass: ZodValidationPipe },
    { provide: APP_FILTER, useClass: AllExceptionsFilter },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_INTERCEPTOR, useClass: HttpCacheInterceptor },
  ],
})
export class AppModule {}
