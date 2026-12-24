import './instrument.js'

import { ConfigService } from '@nestjs/config'
import { NestFactory } from '@nestjs/core'
import { NestNodeApplication, NodeAdapter } from '@nestjs/platform-node'
import { RedisStore } from 'connect-redis'
import { csrfSync } from 'csrf-sync'
import session from 'express-session'
import { Logger } from 'nestjs-pino'

import { AppModule } from './app.module.js'
import { REDIS_CLIENT } from './core/database/redis.provider.js'
import { setupSwagger } from './swagger.config.js'

async function bootstrap() {
  const app = await NestFactory.create<NestNodeApplication>(
    AppModule,
    new NodeAdapter({ trustProxy: true }),
    {
      bufferLogs: true,
    },
  )

  app.useLogger(app.get(Logger))
  app.setGlobalPrefix('api/v1')

  app.use((_req: any, res: any, next: any) => {
    res.setHeader('Cache-Control', 'no-store')
    next()
  })

  const config = app.get(ConfigService)
  const redisClient = app.get(REDIS_CLIENT)

  if (process.env.NODE_ENV !== 'production') {
    setupSwagger(app)
  } else {
    app.useSecurityHeaders()
  }

  app.enableCors({
    origin: [config.getOrThrow('FRONTEND_URL')],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
    allowedHeaders: ['Content-Type', 'x-csrf-token', 'idempotency-key'],
  })

  app.use(
    session({
      store: new RedisStore({ client: redisClient, prefix: 'sess:' }),
      secret: config.getOrThrow('SESSION_SECRET'),
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24,
        secure: config.get('NODE_ENV') === 'production',
        sameSite: config.get('NODE_ENV') === 'production' ? 'none' : 'lax',
      },
    }),
  )

  const { csrfSynchronisedProtection } = csrfSync({
    getTokenFromRequest: (req) => req.headers['x-csrf-token'] as string,
    skipCsrfProtection: (req) => {
      const ignoredPaths = ['/api/v1/auth/login', '/api/v1/auth/register']
      return ignoredPaths.includes(req.path)
    },
  })

  app.use(csrfSynchronisedProtection)

  app.enableShutdownHooks()

  await app.listen(config.get('PORT') || 3000)
}
await bootstrap()
