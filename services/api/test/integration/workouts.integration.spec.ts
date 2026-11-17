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

describe('Workouts integration', () => {
  let app: INestApplication
  let agent: ReturnType<typeof supertest.agent>
  let pool: Pool
  let redisClient: ReturnType<typeof createClient>

  const registerAndLogin = async (name = 'Alice', password = 'secret123') => {
    await agent
      .post('/api/v1/auth/register')
      .send({ name, password, confirmPassword: password })
      .expect(201)
    await agent.post('/api/v1/auth/login').send({ login: name, password }).expect(200)
  }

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
    await pool.query('TRUNCATE sets, exercises, workouts, users CASCADE')
    await registerAndLogin()
  })

  afterAll(async () => {
    await app.close()
    await pool.end()
    await redisClient.quit()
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
            slug: 'squat',
            timeMode: 'base',
            restTime: '03:00',
            sets: [
              { repetitions: 10, weight: 60 },
              { repetitions: 8, weight: 65 },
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
    await agent
      .post('/api/v1/workouts')
      .send({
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
      })
      .expect(201)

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
    expect(Array.isArray(workout.exercises)).toBe(true)
    expect(workout.exercises.length).toBeGreaterThan(0)

    const exercise = workout.exercises[0]
    expect(exercise).toMatchObject({
      id: expect.any(String),
      name: 'Squat',
      restType: 'base',
      restTime: 180,
    })
    expect(Array.isArray(exercise.sets)).toBe(true)
    expect(exercise.sets[0]).toMatchObject({
      id: expect.any(String),
      weight: 60,
      repetitions: 10,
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

  it('rejects unknown exercise slug', async () => {
    await agent
      .post('/api/v1/workouts')
      .send({
        date: '2026-09-12',
        exercises: [
          {
            slug: 'non-existent-exercise',
            timeMode: 'base',
            restTime: '01:00',
            sets: [{ repetitions: 10, weight: 60 }],
          },
        ],
      })
      .expect(400)
  })
})
