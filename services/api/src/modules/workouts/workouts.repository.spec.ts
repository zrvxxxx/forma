import type { Pool } from 'pg'
import { describe, expect, it, vi } from 'vitest'

import type { CreateWorkout } from './dto/create-workout.js'
import { WorkoutsRepository } from './workouts.repository.js'

const makeClient = () => {
  const query = vi.fn()
  const release = vi.fn()

  return { query, release }
}

const makeRepository = (db: Partial<Pool>) => new WorkoutsRepository(db as unknown as Pool)

const createWorkout: CreateWorkout = {
  name: 'Leg day',
  date: '2024-01-15',
  review: null,
  nextNote: null,
  exercises: [
    {
      slug: 'squat',
      timeMode: 'base',
      restTime: 90,
      sets: [
        { repetitions: 10, weight: 60 },
        { repetitions: 8, weight: 70 },
      ],
    },
  ],
}

describe('WorkoutsRepository', () => {
  describe('get', () => {
    it('queries a workout by id and owner', async () => {
      const rows = [{ id: 'w-1', name: 'Leg day', exercises: [] }]
      const query = vi.fn().mockResolvedValue({ rows })
      const repository = makeRepository({ query })

      const result = await repository.get('user-1', 'w-1')

      expect(result).toEqual(rows[0])
      const [sql, params] = query.mock.calls[0] as [string, unknown[]]
      expect(params).toEqual(['w-1', 'user-1'])
      expect(sql).toContain('w.name')
      expect(sql).toContain('WHERE w.id = $1')
      expect(sql).toContain('AND w.owner_id = $2')
    })

    it('returns null when the workout is missing', async () => {
      const query = vi.fn().mockResolvedValue({ rows: [] })
      const repository = makeRepository({ query })

      await expect(repository.get('user-1', 'w-1')).resolves.toBeNull()
    })
  })

  describe('getAll', () => {
    it('queries workouts without a cursor', async () => {
      const query = vi.fn().mockResolvedValue({ rows: [{ id: 'w-1' }] })
      const repository = makeRepository({ query })

      const result = await repository.getAll('user-1', { limit: 20, cursor: null as never })

      expect(result).toEqual([{ id: 'w-1' }])
      const [sql, params] = query.mock.calls[0] as [string, unknown[]]
      expect(sql).toContain('w.name AS name')
      expect(params).toEqual(['user-1', 20])
      expect(sql).not.toContain('AND (w.performed_on, w.created_at, w.id) < ($3, $4, $5)')
    })

    it('adds the cursor condition and params when a cursor is provided', async () => {
      const query = vi.fn().mockResolvedValue({ rows: [] })
      const repository = makeRepository({ query })

      await repository.getAll('user-1', {
        limit: 10,
        cursor: { date: '2024-01-10', createdAt: '2024-01-10T10:00:00Z', id: 'w-1' },
      })

      const [sql, params] = query.mock.calls[0] as [string, unknown[]]
      expect(params).toEqual(['user-1', 10, '2024-01-10', '2024-01-10T10:00:00Z', 'w-1'])
      expect(sql).toContain('AND (w.performed_on, w.created_at, w.id) < ($3, $4, $5)')
    })
  })

  describe('getExercises', () => {
    it('queries exercise history for the last year', async () => {
      const rows = [
        {
          date: '2024-01-15',
          slug: 'squat',
          restType: 'base',
          restTime: 120,
          name: 'Leg day',
          sets: [],
        },
      ]
      const query = vi.fn().mockResolvedValue({ rows })
      const repository = makeRepository({ query })

      const result = await repository.getExercises('user-1', 'squat')

      expect(result).toEqual(rows)
      const [sql, params] = query.mock.calls[0] as [string, unknown[]]
      expect(params).toEqual(['user-1', 'squat'])
      expect(sql).toContain('e.slug AS slug')
      expect(sql).toContain('w.name AS name')
      expect(sql).toContain("w.performed_on >= CURRENT_DATE - INTERVAL '1 year'")
      expect(sql).toContain('w.performed_on <= CURRENT_DATE')
      expect(sql).toContain('ORDER BY w.performed_on DESC, e.position')
    })
  })

  describe('getExerciseSlugs', () => {
    it('returns distinct exercise slugs of the user', async () => {
      const rows = [{ slug: 'plank' }, { slug: 'squat' }]
      const query = vi.fn().mockResolvedValue({ rows })
      const repository = makeRepository({ query })

      const result = await repository.getExerciseSlugs('user-1')

      expect(result).toEqual(rows)
      expect(query).toHaveBeenCalledWith(expect.stringContaining('SELECT DISTINCT'), ['user-1'])
    })

    it('returns an empty array when there are no rows', async () => {
      const query = vi.fn().mockResolvedValue({ rows: null })
      const repository = makeRepository({ query })

      await expect(repository.getExerciseSlugs('user-1')).resolves.toEqual([])
    })
  })

  describe('getDates', () => {
    it('returns distinct workout dates in descending order', async () => {
      const rows = [{ date: '2024-01-15' }, { date: '2024-01-10' }]
      const query = vi.fn().mockResolvedValue({ rows })
      const repository = makeRepository({ query })

      const result = await repository.getDates('user-1')

      expect(result).toEqual(rows)
      const [sql, params] = query.mock.calls[0] as [string, unknown[]]
      expect(params).toEqual(['user-1'])
      expect(sql).toContain('SELECT DISTINCT')
      expect(sql).toContain('ORDER BY date DESC')
    })
  })

  describe('delete', () => {
    it('returns true when a workout was deleted', async () => {
      const query = vi.fn().mockResolvedValue({ rowCount: 1 })
      const repository = makeRepository({ query })

      await expect(repository.delete('user-1', 'workout-1')).resolves.toBe(true)
      expect(query).toHaveBeenCalledWith(expect.stringContaining('DELETE FROM workouts'), [
        'user-1',
        'workout-1',
      ])
    })

    it('returns false when no workout was deleted', async () => {
      const query = vi.fn().mockResolvedValue({ rowCount: 0 })
      const repository = makeRepository({ query })

      await expect(repository.delete('user-1', 'workout-1')).resolves.toBe(false)
    })
  })

  describe('create', () => {
    it('inserts the workout, exercises and sets in a transaction', async () => {
      const client = makeClient()
      client.query
        .mockResolvedValueOnce({})
        .mockResolvedValueOnce({ rows: [{ id: 'w-1' }] })
        .mockResolvedValueOnce({ rows: [{ id: 'e-1' }] })
        .mockResolvedValueOnce({})
        .mockResolvedValueOnce({})
      const connect = vi.fn().mockResolvedValue(client)
      const repository = makeRepository({ connect })

      const result = await repository.create('user-1', createWorkout)

      expect(result).toEqual({ id: 'w-1' })
      expect(client.query.mock.calls[0][0]).toBe('BEGIN')
      expect(client.query.mock.calls.at(-1)?.[0]).toBe('COMMIT')
      expect(client.release).toHaveBeenCalledTimes(1)

      const setsCall = client.query.mock.calls[3]
      expect(setsCall[1]).toEqual(['e-1', 'base', [60, 70], [10, 8], [null, null], [0, 1]])

      const workoutCall = client.query.mock.calls[1]
      expect(workoutCall[1]).toEqual(['user-1', 'Leg day', null, null, '2024-01-15'])
    })

    it('inserts a null workout name', async () => {
      const client = makeClient()
      client.query
        .mockResolvedValueOnce({})
        .mockResolvedValueOnce({ rows: [{ id: 'w-1' }] })
        .mockResolvedValueOnce({ rows: [{ id: 'e-1' }] })
        .mockResolvedValueOnce({})
        .mockResolvedValueOnce({})
      const connect = vi.fn().mockResolvedValue(client)
      const repository = makeRepository({ connect })

      await repository.create('user-1', { ...createWorkout, name: null })

      const workoutCall = client.query.mock.calls[1]
      expect(workoutCall[1]).toEqual(['user-1', null, null, null, '2024-01-15'])
    })

    it('rolls back and releases the client when a query fails', async () => {
      const client = makeClient()
      client.query
        .mockResolvedValueOnce({})
        .mockRejectedValueOnce(new Error('boom'))
        .mockResolvedValueOnce({})
      const connect = vi.fn().mockResolvedValue(client)
      const repository = makeRepository({ connect })

      await expect(repository.create('user-1', createWorkout)).rejects.toThrow('boom')

      const calls = client.query.mock.calls as [string][]
      expect(calls.some(([sql]) => sql === 'ROLLBACK')).toBe(true)
      expect(client.release).toHaveBeenCalledTimes(1)
    })
  })
})
