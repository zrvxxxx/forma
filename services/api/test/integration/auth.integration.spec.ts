import { INestApplication } from '@nestjs/common'
import { ConfigService , ConfigModule } from '@nestjs/config'
import { Test } from '@nestjs/testing'
import { RedisStore } from 'connect-redis'
import session from 'express-session'
import { Pool } from 'pg'
import { createClient } from 'redis'
import * as supertest from 'supertest'
import { describe, expect, it, beforeAll, afterAll, beforeEach } from 'vitest'

import { CursorModule } from '../../src/common/cursor/cursor.module.js'
import { CoreModule } from '../../src/core/core.module.js'
import { POSTGRES_POOL } from '../../src/core/database/postgres.provider.js'
import { REDIS_CLIENT } from '../../src/core/database/redis.provider.js'
import { AuthModule } from '../../src/modules/auth/auth.module.js'
import { ExercisesModule } from '../../src/modules/exercises/exercises.module.js'
import { UsersModule } from '../../src/modules/users/users.module.js'
import { WorkoutsModule } from '../../src/modules/workouts/workouts.module.js'

describe('Auth integration', () => {
  let app: INestApplication
  let agent: ReturnType<typeof supertest.agent>
  let pool: Pool
  let redisClient: ReturnType<typeof createClient>

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        CoreModule,
        CursorModule,
        AuthModule,
        UsersModule,
        WorkoutsModule,
        ExercisesModule,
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

    await app.init()
    agent = supertest.agent(app.getHttpServer())
    pool = app.get(POSTGRES_POOL)
  })

  beforeEach(async () => {
    await pool.query('TRUNCATE users CASCADE')
  })

  afterAll(async () => {
    await app.close()
    await pool.end()
    await redisClient.quit()
  })

  it('registers a new user', async () => {
    const res = await agent
      .post('/api/v1/auth/register')
      .send({ name: 'Alice', password: 'secret123', confirmPassword: 'secret123' })
      .expect(201)

    expect(res.body.success).toBe(true)
    expect(res.body.data).toMatchObject({ name: 'Alice' })
    expect(res.body.data.id).toBeDefined()
  })

  it('rejects registration with an existing name', async () => {
    await agent
      .post('/api/v1/auth/register')
      .send({ name: 'Alice', password: 'secret123', confirmPassword: 'secret123' })
      .expect(201)

    await agent
      .post('/api/v1/auth/register')
      .send({ name: 'Alice', password: 'secret123', confirmPassword: 'secret123' })
      .expect(409)
  })

  it('rejects invalid registration data', async () => {
    await agent
      .post('/api/v1/auth/register')
      .send({ name: 'Al', password: 'short', confirmPassword: 'short' })
      .expect(400)
  })

  it('logs in a registered user', async () => {
    await agent
      .post('/api/v1/auth/register')
      .send({ name: 'Alice', password: 'secret123', confirmPassword: 'secret123' })
      .expect(201)

    const res = await agent
      .post('/api/v1/auth/login')
      .send({ login: 'Alice', password: 'secret123' })
      .expect(200)

    expect(res.body.success).toBe(true)
    expect(res.body.data).toMatchObject({ name: 'Alice' })
  })

  it('rejects login with wrong password', async () => {
    await agent
      .post('/api/v1/auth/register')
      .send({ name: 'Alice', password: 'secret123', confirmPassword: 'secret123' })
      .expect(201)

    await agent
      .post('/api/v1/auth/login')
      .send({ login: 'Alice', password: 'wrong' })
      .expect(401)
  })

  it('rejects login for unknown user', async () => {
    await agent
      .post('/api/v1/auth/login')
      .send({ login: 'Nobody', password: 'secret123' })
      .expect(401)
  })

  it('returns 401 for unauthenticated access to /users/me', async () => {
    const unauthAgent = supertest.agent(app.getHttpServer())
    await unauthAgent.get('/api/v1/users/me').expect(401)
  })

  it('returns the current user after login', async () => {
    await agent
      .post('/api/v1/auth/register')
      .send({ name: 'Alice', password: 'secret123', confirmPassword: 'secret123' })
      .expect(201)

    await agent.post('/api/v1/auth/login').send({ login: 'Alice', password: 'secret123' })

    const res = await agent.get('/api/v1/users/me').expect(200)

    expect(res.body.success).toBe(true)
    expect(res.body.data).toMatchObject({ name: 'Alice' })
  })
})
