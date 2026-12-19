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
import { createClient } from 'redis'
import supertest from 'supertest'
import { describe, expect, it, beforeAll, afterAll, beforeEach, afterEach } from 'vitest'

import { CursorModule } from '../../src/common/cursor/cursor.module.js'
import { Cursor } from '../../src/common/cursor/cursor.service.js'
import { AllExceptionsFilter } from '../../src/common/filters/all-exceptions.js'
import { CacheModule } from '../../src/core/cache/cache.module.js'
import { CacheService } from '../../src/core/cache/cache.service.js'
import { POSTGRES_POOL } from '../../src/core/database/postgres.provider.js'
import { REDIS_CLIENT } from '../../src/core/database/redis.provider.js'
import { AuthModule } from '../../src/modules/auth/auth.module.js'
import { ExercisesModule } from '../../src/modules/exercises/exercises.module.js'
import { UsersModule } from '../../src/modules/users/users.module.js'
import { WorkoutsModule } from '../../src/modules/workouts/workouts.module.js'

@Global()
@Module({
  providers: [
    {
      provide: PinoLogger,
      useValue: { info: () => {}, error: () => {}, warn: () => {}, debug: () => {} },
    },
    {
      provide: Cursor,
      useValue: { encodeCursor: () => null, decodeCursor: () => null },
    },
    {
      provide: POSTGRES_POOL,
      useFactory: async (configService: ConfigService) => {
        const pgPool = new Pool({
          connectionString: configService.getOrThrow<string>('POSTGRES_URL'),
        })
        await pgPool.query('SELECT NOW()')
        return pgPool
      },
      inject: [ConfigService],
    },
    {
      provide: REDIS_CLIENT,
      useFactory: async (configService: ConfigService) => {
        const client = createClient({ url: configService.getOrThrow('REDIS_URL') })
        await client.connect()
        return client
      },
      inject: [ConfigService],
    },
    { provide: CacheService, useClass: CacheService },
  ],
  exports: [PinoLogger, Cursor, POSTGRES_POOL, REDIS_CLIENT, CacheService],
})
class MockLoggerModule {}

describe('Workouts integration', () => {
  let app: INestApplication
  let agent: ReturnType<typeof supertest.agent>
  let pool: Pool
  let redisClient: ReturnType<typeof createClient>
  let csrfToken: string
  let userName: string

  const key = () => randomUUID()
  const uniqueName = () => `workout_${randomUUID().replaceAll('-', '').slice(0, 16)}`

  const fetchCsrf = async (a: ReturnType<typeof supertest.agent>) => {
    const res = await a.get('/api/v1/__test/csrf-token').expect(200)
    return res.body.token as string
  }

  const registerAndLogin = async (name = 'workout_alice', password = 'secret123') => {
    await agent
      .post('/api/v1/auth/register')
      .set('Idempotency-Key', key())
      .send({ name, password, confirmPassword: password })
      .expect(201)
    await agent
      .post('/api/v1/auth/login')
      .set('Idempotency-Key', key())
      .send({ login: name, password })
      .expect(200)
    csrfToken = await fetchCsrf(agent)
  }

  const createWorkout = (body: unknown, a = agent, token = csrfToken) =>
    a
      .post('/api/v1/workouts')
      .set('Idempotency-Key', key())
      .set('x-csrf-token', token)
      .send(body as object)

  const workoutBody = (overrides: Record<string, unknown> = {}) => ({
    name: null,
    date: '2026-09-12',
    review: null,
    nextNote: null,
    exercises: [
      {
        slug: 'squat',
        timeMode: 'base',
        restTime: '03:00',
        sets: [{ repetitions: 10, weight: 60 }],
      },
    ],
    ...overrides,
  })

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        ClsModule.forRoot({ global: true }),
        CacheModule,
        MockLoggerModule,
        CursorModule,
        AuthModule,
        UsersModule,
        WorkoutsModule,
        ExercisesModule,
      ],
      providers: [
        { provide: APP_PIPE, useClass: ZodValidationPipe },
        { provide: APP_FILTER, useClass: AllExceptionsFilter },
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

    const { csrfSynchronisedProtection, generateToken } = csrfSync({
      getTokenFromRequest: (req) => req.headers['x-csrf-token'] as string,
      skipCsrfProtection: (req) => {
        const ignoredPaths = ['/api/v1/auth/login', '/api/v1/auth/register']
        return ignoredPaths.includes(req.path)
      },
    })
    app.use(csrfSynchronisedProtection)

    app
      .getHttpAdapter()
      .getInstance()
      .get('/api/v1/__test/csrf-token', (req: any, res: any) => {
        res.json({ token: generateToken(req) })
      })

    await app.init()
    agent = supertest.agent(app.getHttpServer())
    pool = app.get(POSTGRES_POOL)
  })

  beforeEach(async () => {
    agent = supertest.agent(app.getHttpServer())
    userName = uniqueName()
    await registerAndLogin(userName)
  })

  afterEach(async () => {
    await pool.query('DELETE FROM users WHERE name = $1', [userName])
  })

  afterAll(async () => {
    await app.close()
    await pool.end()
    await redisClient.quit()
  })

  it('creates a workout with exercises and sets', async () => {
    const res = await createWorkout({
      name: null,
      date: '2026-09-12',
      review: 'Felt strong',
      nextNote: 'Add weight',
      exercises: [
        {
          slug: 'squat',
          timeMode: 'base',
          restTime: '03:00',
          sets: [
            { repetitions: 10, weight: 60 },
            { repetitions: 8, weight: 65 },
          ],
        },
      ],
    }).expect(201)

    expect(res.body.success).toBe(true)
  })

  it('rejects workout creation without authentication', async () => {
    const unauthAgent = supertest.agent(app.getHttpServer())
    const token = await fetchCsrf(unauthAgent)
    await createWorkout(
      { name: null, date: '2026-09-12', exercises: [] },
      unauthAgent,
      token,
    ).expect(401)
  })

  it('gets workouts for the current user', async () => {
    await createWorkout({
      name: null,
      date: '2026-09-12',
      review: 'Felt strong',
      nextNote: 'Add weight',
      exercises: [
        {
          slug: 'squat',
          timeMode: 'base',
          restTime: '03:00',
          sets: [{ repetitions: 10, weight: 60 }],
        },
      ],
    }).expect(201)

    const res = await agent.get('/api/v1/workouts').expect(200)

    expect(res.body.success).toBe(true)
    expect(Array.isArray(res.body.data.workouts)).toBe(true)
    expect(res.body.data.workouts.length).toBeGreaterThan(0)

    const workout = res.body.data.workouts[0]
    expect(workout).toMatchObject({
      id: expect.any(String),
      date: '2026-09-12',
      review: 'Felt strong',
    })
    expect(workout.exercises.length).toBeGreaterThan(0)

    const exercise = workout.exercises[0]
    expect(exercise).toMatchObject({
      id: expect.any(String),
      name: 'Squat',
      restType: 'base',
      restTime: 180,
    })
    expect(exercise.sets[0]).toMatchObject({
      id: expect.any(String),
      weight: 60,
      repetitions: 10,
    })
  })

  it('gets a workout by id with translated exercises and groups', async () => {
    await createWorkout(
      workoutBody({ name: 'Leg day', review: 'Felt strong', nextNote: 'Add weight' }),
    ).expect(201)

    const list = await agent.get('/api/v1/workouts').expect(200)
    const workoutId = list.body.data.workouts[0].id as string

    const res = await agent.get(`/api/v1/workouts/${workoutId}?lang=en`).expect(200)

    expect(res.body.success).toBe(true)
    expect(res.body.data).toMatchObject({
      name: 'Leg day',
      review: 'Felt strong',
      nextNote: 'Add weight',
      date: '2026-09-12',
    })

    const exercise = res.body.data.exercises[0]
    expect(exercise).toMatchObject({
      id: expect.any(String),
      name: 'Squat',
      restType: 'base',
      restTime: 180,
      sets: [{ id: expect.any(String), weight: 60, repetitions: 10, restTime: null }],
    })
    expect(exercise.groups.length).toBeGreaterThan(0)
    expect(exercise.groups).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          group: expect.any(String),
          role: expect.any(String),
        }),
      ]),
    )
  })

  it('returns 404 when the requested workout does not exist', async () => {
    await agent.get('/api/v1/workouts/00000000-0000-4000-8000-000000000000').expect(404)
  })

  it('returns the workout dates', async () => {
    await createWorkout(workoutBody()).expect(201)

    const res = await agent.get('/api/v1/workouts/dates').expect(200)

    expect(res.body.success).toBe(true)
    expect(res.body.data).toEqual([{ date: '2026-09-12' }])
  })

  it('returns the history of one exercise', async () => {
    await createWorkout(workoutBody({ name: 'Leg day' })).expect(201)

    const res = await agent.get('/api/v1/workouts/exercises?slug=squat').expect(200)

    expect(res.body.success).toBe(true)
    expect(res.body.data).toEqual([
      {
        date: '2026-09-12',
        slug: 'squat',
        name: 'Leg day',
        restType: 'base',
        restTime: 180,
        sets: [{ weight: 60, repetitions: 10, restTime: null }],
      },
    ])
  })

  it('rejects a history request for an unknown exercise', async () => {
    await agent.get('/api/v1/workouts/exercises?slug=unknown').expect(400)
  })

  it('returns exercises used by the user', async () => {
    await createWorkout(workoutBody()).expect(201)

    const res = await agent.get('/api/v1/users/me/exercises?lang=en').expect(200)

    expect(res.body.success).toBe(true)
    expect(res.body.data).toEqual([{ slug: 'squat', name: 'Squat' }])
  })

  it('deletes a workout of the current user', async () => {
    await createWorkout(workoutBody()).expect(201)

    const list = await agent.get('/api/v1/workouts').expect(200)
    const workoutId = list.body.data.workouts[0].id as string

    await agent.delete(`/api/v1/workouts/${workoutId}`).set('x-csrf-token', csrfToken).expect(204)

    const afterDelete = await agent.get('/api/v1/workouts').expect(200)
    expect(afterDelete.body.data.workouts).toEqual([])
  })

  it('returns 404 when deleting a missing workout', async () => {
    await agent
      .delete('/api/v1/workouts/00000000-0000-4000-8000-000000000000')
      .set('x-csrf-token', csrfToken)
      .expect(404)
  })

  it('rejects invalid workout data', async () => {
    await createWorkout({ name: null, date: 'not-a-date', exercises: [] }).expect(400)
  })

  it('rejects unknown exercise slug', async () => {
    await createWorkout({
      name: null,
      date: '2026-09-12',
      exercises: [
        {
          slug: 'non-existent-exercise',
          timeMode: 'base',
          restTime: '01:00',
          sets: [{ repetitions: 10, weight: 60 }],
        },
      ],
    }).expect(400)
  })

  it('creates and returns a workout name', async () => {
    await createWorkout(workoutBody({ name: 'Leg day' })).expect(201)

    const res = await agent.get('/api/v1/workouts').expect(200)

    expect(res.body.data.workouts[0].name).toBe('Leg day')
  })

  it('stores a null workout name', async () => {
    await createWorkout(workoutBody({ name: null })).expect(201)

    const res = await agent.get('/api/v1/workouts').expect(200)

    expect(res.body.data.workouts[0].name).toBeNull()
  })

  it('trims the workout name', async () => {
    await createWorkout(workoutBody({ name: '  Leg day  ' })).expect(201)

    const res = await agent.get('/api/v1/workouts').expect(200)

    expect(res.body.data.workouts[0].name).toBe('Leg day')
  })

  it('rejects an empty workout name', async () => {
    await createWorkout(workoutBody({ name: '' })).expect(400)
  })

  it('rejects a whitespace-only workout name', async () => {
    await createWorkout(workoutBody({ name: '   ' })).expect(400)
  })

  it('rejects a workout name longer than 40 characters', async () => {
    await createWorkout(workoutBody({ name: 'a'.repeat(41) })).expect(400)
  })

  it('rejects a missing workout name', async () => {
    const body = workoutBody()
    delete (body as Record<string, unknown>).name

    await createWorkout(body).expect(400)
  })
})
