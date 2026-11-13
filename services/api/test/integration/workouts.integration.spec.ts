import { INestApplication } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { Test } from '@nestjs/testing'
import { RedisStore } from 'connect-redis'
import session from 'express-session'
import * as supertest from 'supertest'
import { describe, expect, it, vi, beforeAll, afterAll } from 'vitest'

import { CursorModule } from '../../src/common/cursor/cursor.module.js'
import { CoreModule } from '../../src/core/core.module.js'
import { POSTGRES_POOL } from '../../src/core/database/postgres.provider.js'
import { REDIS_CLIENT } from '../../src/core/database/redis.provider.js'
import { AuthModule } from '../../src/modules/auth/auth.module.js'
import { UsersModule } from '../../src/modules/users/users.module.js'
import { UsersRepository } from '../../src/modules/users/users.repository.js'
import type { Register } from '../../src/modules/users/users.types.js'
import type { CreateWorkout } from '../../src/modules/workouts/dto/create-workout.js'
import { WorkoutsModule } from '../../src/modules/workouts/workouts.module.js'
import { WorkoutsRepository } from '../../src/modules/workouts/workouts.repository.js'

process.env.POSTGRES_URL = 'postgresql://test:test@localhost:5432/test'
process.env.REDIS_URL = 'redis://localhost:6379'
process.env.SESSION_SECRET = 'test-secret-key'
process.env.CURSOR_KEY = Buffer.alloc(32).toString('base64')

function createMockPool() {
  const client = {
    query: vi.fn(() => Promise.resolve({ rows: [] })),
    release: vi.fn(),
  }
  const connect = vi.fn().mockResolvedValue(client)
  return {
    pool: {
      query: vi.fn(() => Promise.resolve({ rows: [] })),
      connect,
      end: vi.fn(),
    },
  }
}

function createMockRedis() {
  const store = new Map<string, string>()
  const client = {
    connect: vi.fn().mockResolvedValue(undefined),
    get: vi.fn((key: string, ..._rest: unknown[]) => {
      const callback = _rest[_rest.length - 1]
      const data = store.get(key) ?? null
      if (typeof callback === 'function') {
        callback(null, data)
      }
      return Promise.resolve(data)
    }),
    set: vi.fn((key: string, value: unknown, ..._rest: unknown[]) => {
      const callback = _rest[_rest.length - 1]
      if (typeof callback === 'function') {
        callback()
      }
      store.set(key, String(value))
      return Promise.resolve('OK')
    }),
    del: vi.fn((key: string, ..._rest: unknown[]) => {
      const callback = _rest[_rest.length - 1]
      if (typeof callback === 'function') {
        callback()
      }
      store.delete(key)
      return Promise.resolve(1)
    }),
    exists: vi.fn((key: string, ..._rest: unknown[]) => {
      const callback = _rest[_rest.length - 1]
      const n = store.has(key) ? 1 : 0
      if (typeof callback === 'function') {
        callback(null, n)
      }
      return Promise.resolve(n)
    }),
    expire: vi.fn(),
    on: vi.fn(),
  }
  return new Proxy(client, {
    get: (target, prop) => {
      if (prop in target) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-return
        return (target as Record<string, unknown>)[prop as string]
      }
      return vi.fn().mockResolvedValue(undefined)
    },
  })
}

async function createTestApp(usersRepo: UsersRepository, workoutsRepo: WorkoutsRepository) {
  const { pool } = createMockPool()
  const redisClient = createMockRedis()

  const moduleRef = await Test.createTestingModule({
    imports: [
      ConfigModule.forRoot({ isGlobal: true }),
      CoreModule,
      CursorModule,
      AuthModule,
      UsersModule,
      WorkoutsModule,
    ],
  })
    .overrideProvider(POSTGRES_POOL)
    .useValue(pool)
    .overrideProvider(REDIS_CLIENT)
    .useValue(redisClient)
    .overrideProvider(UsersRepository)
    .useValue(usersRepo)
    .overrideProvider(WorkoutsRepository)
    .useValue(workoutsRepo)
    .compile()

  const app = moduleRef.createNestApplication()
  app.setGlobalPrefix('api/v1')
  app.use(
    session({
      store: new RedisStore({ client: redisClient, prefix: 'sess:' }),
      secret: process.env.SESSION_SECRET!,
      resave: false,
      saveUninitialized: false,
      cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 * 24 },
    }),
  )
  await app.init()

  return app
}

describe('Workouts integration', () => {
  let app: INestApplication
  let agent: ReturnType<typeof supertest.agent>

  const users = new Map<string, { id: string; name: string; password: string }>()
  const createdWorkouts: CreateWorkout[] = []

  const usersRepo = {
    existsByName: vi.fn((name: string) => Promise.resolve(users.has(name))),
    create: vi.fn((data: Register) => {
      const id = crypto.randomUUID()
      users.set(data.name, { id, name: data.name, password: data.password })
      return Promise.resolve({ id, name: data.name })
    }),
    findByName: vi.fn((name: string) => {
      const user = users.get(name)
      return Promise.resolve(user ? { id: user.id, name: user.name, password: user.password } : null)
    }),
    getById: vi.fn((id: string) => {
      const user = [...users.values()].find((u) => u.id === id)
      return Promise.resolve(user ? { name: user.name } : null)
    }),
  } as unknown as UsersRepository

  const workoutsRepo = {
    get: vi.fn((_userId: string, _data: any) => {
      return Promise.resolve(
        createdWorkouts.map((w, i) => ({
          id: `w-${i}`,
          date: w.date,
          review: w.review,
          nextNote: w.nextNote,
          exercises: w.exercises.map((e, ei) => ({
            id: `e-${i}-${ei}`,
            name: e.name,
            restType: e.timeMode,
            restTime: e.restTime ?? null,
            sets: e.sets.map((s, si) => ({
              id: `s-${i}-${ei}-${si}`,
              weight: s.weight ?? 0,
              repetitions: s.repetitions,
              restTime: s.restTime ?? null,
            })),
          })),
        })),
      )
    }),
    create: vi.fn((_userId: string, data: CreateWorkout) => {
      createdWorkouts.push(data)
      return Promise.resolve(undefined)
    }),
  } as unknown as WorkoutsRepository

  beforeAll(async () => {
    app = await createTestApp(usersRepo, workoutsRepo)
    agent = supertest.agent(app.getHttpServer())

    await agent.post('/api/v1/auth/register').send({
      name: 'Alice',
      password: 'secret123',
      confirmPassword: 'secret123',
    })
    await agent.post('/api/v1/auth/login').send({
      login: 'Alice',
      password: 'secret123',
    })
  })

  afterAll(async () => {
    await app.close()
  })

  it('creates a workout with exercises and sets', async () => {
    const res = await agent
      .post('/api/v1/workouts')
      .send({
        date: '2026-09-12',
        review: 'Felt strong',
        nextNote: 'Add weight',
        exercises: [
          {
            name: 'Bench Press',
            timeMode: 'base',
            restTime: '03:00',
            sets: [
              { repetitions: 10, weight: 60 },
              { repetitions: 8, weight: 65 },
            ],
          },
          {
            name: 'Plank',
            timeMode: 'custom',
            sets: [
              { repetitions: 1, weight: null, restTime: '01:00' },
            ],
          },
        ],
      })
      .expect(201)

    expect(res.body.success).toBe(true)
  })

  it('rejects workout creation without authentication', async () => {
    const unauthAgent = supertest.agent(app.getHttpServer())
    await unauthAgent
      .post('/api/v1/workouts')
      .send({ date: '2026-09-12', exercises: [] })
      .expect(401)
  })

  it('gets workouts for the current user', async () => {
    const res = await agent.get('/api/v1/workouts').expect(200)

    expect(res.body.success).toBe(true)
    expect(Array.isArray(res.body.data.workouts)).toBe(true)
    expect(res.body.data.workouts.length).toBeGreaterThan(0)
    expect(res.body.data.workouts[0]).toMatchObject({
      id: expect.any(String),
      date: '2026-09-12',
      review: 'Felt strong',
    })
  })

  it('rejects invalid workout data', async () => {
    await agent
      .post('/api/v1/workouts')
      .send({
        date: 'not-a-date',
        exercises: [],
      })
      .expect(400)
  })
})
