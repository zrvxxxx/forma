import { describe, expect, it } from 'vitest'

import { validateEnv } from './env.js'

const validEnv = {
  EXERCISE_LIBRARY_URL: 'http://localhost:3001',
  EXERCISE_LIBRARY_KEY: 'key',
  POSTGRES_URL: 'postgres://user:pass@localhost:5432/db',
  REDIS_URL: 'redis://localhost:6379',
  SESSION_SECRET: 'secret',
  CURSOR_KEY: 'cursor',
  FRONTEND_URL: 'http://localhost:3000',
}

describe('validateEnv', () => {
  it('accepts a valid environment and applies defaults', () => {
    const env = validateEnv(validEnv)

    expect(env.NODE_ENV).toBe('development')
    expect(env.PORT).toBe(3000)
    expect(env.POSTGRES_URL).toBe(validEnv.POSTGRES_URL)
  })

  it('coerces PORT to a number', () => {
    const env = validateEnv({ ...validEnv, PORT: '4000' })

    expect(env.PORT).toBe(4000)
  })

  it('rejects a non-postgres POSTGRES_URL', () => {
    expect(() => validateEnv({ ...validEnv, POSTGRES_URL: 'mysql://localhost/db' })).toThrow(
      'Некорректные переменные окружения',
    )
  })

  it('rejects a non-redis REDIS_URL', () => {
    expect(() => validateEnv({ ...validEnv, REDIS_URL: 'http://localhost' })).toThrow(
      'Некорректные переменные окружения',
    )
  })

  it('rejects a missing required variable', () => {
    const rest: Record<string, unknown> = { ...validEnv }
    delete rest.SESSION_SECRET

    expect(() => validateEnv(rest)).toThrow('Некорректные переменные окружения')
  })
})
