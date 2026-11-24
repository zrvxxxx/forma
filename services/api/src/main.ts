import './instrument.js'

import { ConfigService } from '@nestjs/config'
import { NestFactory } from '@nestjs/core'
import { NestNodeApplication, NodeAdapter } from '@nestjs/platform-node'
import { RedisStore } from 'connect-redis'
import { csrfSync } from 'csrf-sync';
import { NextFunction, Request, Response } from 'express'
import session from 'express-session'
import { Logger } from 'nestjs-pino'

import { AppModule } from './app.module.js'
import { REDIS_CLIENT } from './core/database/redis.provider.js'

async function bootstrap() {
  const app = await NestFactory.create<NestNodeApplication>(AppModule, new NodeAdapter(), {
    bufferLogs: true,
  })
  app.useLogger(app.get(Logger))

  app.useSecurityHeaders()
  app.enableCors()
  app.setGlobalPrefix('api/v1')

  const config = app.get(ConfigService)
  const redisClient = app.get(REDIS_CLIENT)

  app.use(
    session({
      store: new RedisStore({ client: redisClient, prefix: 'sess:' }),
      secret: config.getOrThrow('SESSION_SECRET'),
      resave: false,
      saveUninitialized: false,
      cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 * 24, secure: true, sameSite: 'strict' },
    }),
  )

  const { csrfSynchronisedProtection } = csrfSync({
    getTokenFromRequest: (req) => req.headers['x-csrf-token'] as string,
  });

  app.use((req: Request, res: Response, next: NextFunction) => {
    if (['api/v1/auth/login', 'api/v1/auth/register'].includes(req.path)) {
      return next();
    }
    return csrfSynchronisedProtection(req, res, next);
  });

  await app.listen(config.get('PORT') || 3000);
}
await bootstrap()
