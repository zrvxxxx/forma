import { randomUUID } from 'node:crypto'

import { INestApplication, Global, Module } from '@nestjs/common'
import { ConfigService, ConfigModule } from '@nestjs/config'
import { APP_FILTER, APP_PIPE } from '@nestjs/core'
import { Test } from '@nestjs/testing'
import { RedisStore } from 'connect-redis'
import { csrfSync } from 'csrf-sync'
import session from 'express-session'
import { ClsModule } from 'nestjs-cls'
import { PinoLogger } from 'nestjs-pino'
import { ZodValidationPipe } from 'nestjs-zod'
import { Pool } from 'pg'
import * as supertest from 'supertest'
import { describe, expect, it, beforeAll, afterAll, beforeEach, afterEach } from 'vitest'

import { CursorModule } from '../../src/common/cursor/cursor.module.js'
import { Cursor } from '../../src/common/cursor/cursor.service.js'
import { AllExceptionsFilter } from '../../src/common/filters/all-exceptions.js'
import { CoreModule } from '../../src/core/core.module.js'
import { POSTGRES_POOL } from '../../src/core/database/postgres.provider.js'
import { REDIS_CLIENT } from '../../src/core/database/redis.provider.js'
import { AuthModule } from '../../src/modules/auth/auth.module.js'
import { UsersModule } from '../../src/modules/users/users.module.js'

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
  const createdUsers: string[] = []

  const uniqueName = () => `auth_${randomUUID().replaceAll('-', '').slice(0, 16)}`
  const key = () => randomUUID()

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        ClsModule.forRoot({ global: true }),
        CoreModule,
        MockLoggerModule,
        CursorModule,
        AuthModule,
        UsersModule,
      ],
      providers: [
        {
          provide: APP_PIPE,
          useClass: ZodValidationPipe,
        },
        {
          provide: APP_FILTER,
          useClass: AllExceptionsFilter,
        },
      ],
    }).compile()

    app = moduleRef.createNestApplication()
    app.setGlobalPrefix('api/v1')

    const config = app.get(ConfigService)

    const redisClient = app.get(REDIS_CLIENT)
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
      skipCsrfProtection: (req) =>
        ['/api/v1/auth/login', '/api/v1/auth/register'].includes(req.path),
    })
    app.use(csrfSynchronisedProtection)

    await app.init()
    agent = supertest.agent(app.getHttpServer())
    pool = app.get(POSTGRES_POOL)
  })

  beforeEach(() => {
    agent = supertest.agent(app.getHttpServer())
  })

  afterEach(async () => {
    for (const name of createdUsers) {
      await pool.query('DELETE FROM users WHERE name = $1', [name])
    }
    createdUsers.length = 0
  })

  afterAll(async () => {
    await app.close()
  })

  it('registers a new user', async () => {
    const name = uniqueName()
    createdUsers.push(name)

    const res = await agent
      .post('/api/v1/auth/register')
      .set('Idempotency-Key', key())
      .send({ name, password: 'secret123', confirmPassword: 'secret123' })
      .expect(201)

    expect(res.body.success).toBe(true)
    expect(res.body.data.user).toMatchObject({ name })
    expect(res.body.data.user.id).toBeDefined()
  })

  it('rejects registration with an existing name', async () => {
    const name = uniqueName()
    createdUsers.push(name)

    await agent
      .post('/api/v1/auth/register')
      .set('Idempotency-Key', key())
      .send({ name, password: 'secret123', confirmPassword: 'secret123' })
      .expect(201)

    await agent
      .post('/api/v1/auth/register')
      .set('Idempotency-Key', key())
      .send({ name, password: 'secret123', confirmPassword: 'secret123' })
      .expect(409)
  })

  it('rejects invalid registration data', async () => {
    await agent
      .post('/api/v1/auth/register')
      .set('Idempotency-Key', key())
      .send({ name: 'Al', password: 'short', confirmPassword: 'short' })
      .expect(400)
  })

  it('logs in a registered user', async () => {
    const name = uniqueName()
    createdUsers.push(name)

    await agent
      .post('/api/v1/auth/register')
      .set('Idempotency-Key', key())
      .send({ name, password: 'secret123', confirmPassword: 'secret123' })
      .expect(201)

    const res = await agent
      .post('/api/v1/auth/login')
      .set('Idempotency-Key', key())
      .send({ login: name, password: 'secret123' })
      .expect(200)

    expect(res.body.success).toBe(true)
    expect(res.body.data.user).toMatchObject({ name })
  })

  it('rejects login with wrong password', async () => {
    const name = uniqueName()
    createdUsers.push(name)

    await agent
      .post('/api/v1/auth/register')
      .set('Idempotency-Key', key())
      .send({ name, password: 'secret123', confirmPassword: 'secret123' })
      .expect(201)

    await agent
      .post('/api/v1/auth/login')
      .set('Idempotency-Key', key())
      .send({ login: name, password: 'wrong' })
      .expect(401)
  })

  it('rejects login for unknown user', async () => {
    await agent
      .post('/api/v1/auth/login')
      .set('Idempotency-Key', key())
      .send({ login: uniqueName(), password: 'secret123' })
      .expect(401)
  })

  it('returns 401 for unauthenticated access to /auth/me', async () => {
    const unauthAgent = supertest.agent(app.getHttpServer())
    await unauthAgent.get('/api/v1/auth/me').expect(401)
  })

  it('returns the current user after login', async () => {
    const name = uniqueName()
    createdUsers.push(name)

    await agent
      .post('/api/v1/auth/register')
      .set('Idempotency-Key', key())
      .send({ name, password: 'secret123', confirmPassword: 'secret123' })
      .expect(201)

    await agent
      .post('/api/v1/auth/login')
      .set('Idempotency-Key', key())
      .send({ login: name, password: 'secret123' })

    const res = await agent.get('/api/v1/auth/me').expect(200)

    expect(res.body.success).toBe(true)
    expect(res.body.data.user).toMatchObject({ name })
  })
})
