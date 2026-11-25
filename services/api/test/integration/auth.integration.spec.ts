import { INestApplication, Global, Module } from '@nestjs/common'
import { APP_PIPE } from '@nestjs/core'
import { ZodValidationPipe } from 'nestjs-zod'
import { Test } from '@nestjs/testing'
import { ClsModule } from 'nestjs-cls'
import { PinoLogger } from 'nestjs-pino'
import { RedisStore } from 'connect-redis'
import session from 'express-session'
import { csrfSync } from 'csrf-sync'
import { Pool } from 'pg'
import { createClient } from 'redis'
import * as supertest from 'supertest'
import { describe, expect, it, beforeAll, afterAll, beforeEach } from 'vitest'

import { CursorModule } from '../../src/common/cursor/cursor.module.js'
import { CoreModule } from '../../src/core/core.module.js'
import { POSTGRES_POOL } from '../../src/core/database/postgres.provider.js'
import { REDIS_CLIENT } from '../../src/core/database/redis.provider.js'
import { Cursor } from '../../src/common/cursor/cursor.service.js'
import { AuthModule } from '../../src/modules/auth/auth.module.js'
import { ExercisesModule } from '../../src/modules/exercises/exercises.module.js'
import { UsersModule } from '../../src/modules/users/users.module.js'
import { WorkoutsModule } from '../../src/modules/workouts/workouts.module.js'

@Global()
@Module({
  providers: [
    {
      provide: PinoLogger,
      useValue: {
        info: () => {},
        error: () => {},
        warn: () => {},
        debug: () => {},
      },
    },
    {
      provide: Cursor,
      useValue: {
        encodeCursor: () => null,
        decodeCursor: () => null,
      },
    },
  ],
  exports: [PinoLogger, Cursor],
})
class MockLoggerModule {}

describe('Auth integration', () => {
  let app: INestApplication
  let agent: ReturnType<typeof supertest.agent>
  let pool: Pool
  let redisClient: ReturnType<typeof createClient>

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        ClsModule.forRoot({ global: true }),
        CoreModule,
        MockLoggerModule,
        AuthModule,
        UsersModule,
        WorkoutsModule,
        ExercisesModule,
      ],
      providers: [
        {
          provide: APP_PIPE,
          useClass: ZodValidationPipe,
        },
      ],
    }).compile()

    app = moduleRef.createNestApplication()
    app.setGlobalPrefix('api/v1')

    const config = app.get(ConfigService)
    redisClient = app.get(REDIS_CLIENT)

    app.use(
      session({
        store: new RedisStore({ client: redisClient, prefix: 'sess:' }),
        secret: config.getOrThrow('SESSION_SECRET'),
        resave: false,
        saveUninitialized: false,
        cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 * 24 },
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

    await app.init()
    agent = supertest.agent(app.getHttpServer())
    pool = app.get(POSTGRES_POOL)
  })

  beforeEach(async () => {
    await pool.query('TRUNCATE users CASCADE')
  })

  afterAll(async () => {
    await app.close()
  })

  it('registers a new user', async () => {
    const res = await agent
      .post('/api/v1/auth/register')
      .set('Idempotency-Key', 'register-1')
      .send({ name: 'Alice', password: 'secret123', confirmPassword: 'secret123' })
      .expect(201)

    expect(res.body.success).toBe(true)
    expect(res.body.data.user).toMatchObject({ name: 'Alice' })
    expect(res.body.data.user.id).toBeDefined()
  })

  it('rejects registration with an existing name', async () => {
    await agent
      .post('/api/v1/auth/register')
      .set('Idempotency-Key', 'register-2')
      .send({ name: 'Alice', password: 'secret123', confirmPassword: 'secret123' })
      .expect(201)

    await agent
      .post('/api/v1/auth/register')
      .set('Idempotency-Key', 'register-3')
      .send({ name: 'Alice', password: 'secret123', confirmPassword: 'secret123' })
      .expect(409)
  })

  it('rejects invalid registration data', async () => {
    await agent
      .post('/api/v1/auth/register')
      .set('Idempotency-Key', 'register-4')
      .send({ name: 'Al', password: 'short', confirmPassword: 'short' })
      .expect(400)
  })

  it('logs in a registered user', async () => {
    await agent
      .post('/api/v1/auth/register')
      .set('Idempotency-Key', 'register-5')
      .send({ name: 'Alice', password: 'secret123', confirmPassword: 'secret123' })
      .expect(201)

    const res = await agent
      .post('/api/v1/auth/login')
      .set('Idempotency-Key', 'login-1')
      .send({ login: 'Alice', password: 'secret123' })
      .expect(200)

    expect(res.body.success).toBe(true)
    expect(res.body.data.user).toMatchObject({ name: 'Alice' })
  })

  it('rejects login with wrong password', async () => {
    await agent
      .post('/api/v1/auth/register')
      .set('Idempotency-Key', 'register-6')
      .send({ name: 'Alice', password: 'secret123', confirmPassword: 'secret123' })
      .expect(201)

    await agent
      .post('/api/v1/auth/login')
      .set('Idempotency-Key', 'login-2')
      .send({ login: 'Alice', password: 'wrong' })
      .expect(401)
  })

  it('rejects login for unknown user', async () => {
    await agent
      .post('/api/v1/auth/login')
      .set('Idempotency-Key', 'login-3')
      .send({ login: 'Nobody', password: 'secret123' })
      .expect(401)
  })

  it('returns 401 for unauthenticated access to /users/me', async () => {
    const unauthAgent = supertest.agent(app.getHttpServer())
    await unauthAgent.get('/api/v1/auth/me').expect(401)
  })

  it('returns the current user after login', async () => {
    await agent
      .post('/api/v1/auth/register')
      .set('Idempotency-Key', 'register-7')
      .send({ name: 'Alice', password: 'secret123', confirmPassword: 'secret123' })
      .expect(201)

    await agent
      .post('/api/v1/auth/login')
      .set('Idempotency-Key', 'login-4')
      .send({ login: 'Alice', password: 'secret123' })

    const res = await agent.get('/api/v1/auth/me').expect(200)

    expect(res.body.success).toBe(true)
    expect(res.body.data.user).toMatchObject({ name: 'Alice' })
  })
})
