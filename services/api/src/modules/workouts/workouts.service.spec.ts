import { InternalServerErrorException } from '@nestjs/common'
import { PinoLogger } from 'nestjs-pino'
import { describe, expect, it, vi } from 'vitest'

import type { Cursor } from '#cursor/cursor.service.js'

import type { ExercisesClient } from '../exercises/exercises.client.js'

import type { WorkoutsRepository } from './workouts.repository.js'
import { WorkoutsService } from './workouts.service.js'

const repositoryMock = {
  get: vi.fn(),
  getExercises: vi.fn(),
  getExerciseSlugs: vi.fn(),
  getDates: vi.fn(),
  create: vi.fn(),
  delete: vi.fn(),
}

const exercisesClientMock = {
  get: vi.fn(),
  getSlugs: vi.fn(),
}

const cursorMock = {
  encodeCursor: vi.fn(),
  decodeCursor: vi.fn(),
}

const pinoMock = {
  warn: vi.fn(),
  error: vi.fn(),
  info: vi.fn(),
}

const makeService = () =>
  new WorkoutsService(
    repositoryMock as unknown as WorkoutsRepository,
    exercisesClientMock as unknown as ExercisesClient,
    cursorMock as unknown as Cursor,
    pinoMock as unknown as PinoLogger,
  )

describe('WorkoutsService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('get', () => {
    it('returns workouts without cursor when no cursor is provided', async () => {
      const service = makeService()

      repositoryMock.get.mockResolvedValue([{ id: '1', date: '2024-01-15', exercises: [] }])
      exercisesClientMock.get.mockResolvedValue([{ slug: 'squat', name: 'Squat' }])

      const result = await service.get('user-1', { limit: 20, lang: 'en' })

      expect(repositoryMock.get).toHaveBeenCalledWith('user-1', {
        limit: 20,
        cursor: null,
      })
      expect(exercisesClientMock.get).toHaveBeenCalledWith('en')
      expect(result).toEqual({
        workouts: [{ id: '1', date: '2024-01-15', exercises: [] }],
      })
      expect(cursorMock.encodeCursor).not.toHaveBeenCalled()
    })

    it('returns the workout name from the repository', async () => {
      const service = makeService()

      repositoryMock.get.mockResolvedValue([
        { id: '1', name: 'Leg day', date: '2024-01-15', exercises: [] },
      ])
      exercisesClientMock.get.mockResolvedValue([])

      const result = await service.get('user-1', { limit: 20, lang: 'en' })

      expect(result.workouts[0].name).toBe('Leg day')
    })

    it('decodes and passes cursor when provided', async () => {
      const service = makeService()

      repositoryMock.get.mockResolvedValue([])
      exercisesClientMock.get.mockResolvedValue([])
      cursorMock.decodeCursor.mockReturnValue({ date: '2024-01-10', id: '0' })

      await service.get('user-1', { limit: 20, cursor: 'some-cursor' } as any)

      expect(cursorMock.decodeCursor).toHaveBeenCalledWith('some-cursor')
      expect(repositoryMock.get).toHaveBeenCalledWith('user-1', {
        limit: 20,
        cursor: { date: '2024-01-10', id: '0' },
      })
    })

    it('throws InternalServerErrorException when repository returns no workouts', async () => {
      const service = makeService()

      repositoryMock.get.mockResolvedValue(null)
      exercisesClientMock.get.mockResolvedValue([])

      await expect(service.get('user-1', { limit: 20 } as any)).rejects.toThrow(
        InternalServerErrorException,
      )
    })

    it('maps exercises with translations for base rest type', async () => {
      const service = makeService()

      repositoryMock.get.mockResolvedValue([
        {
          id: '1',
          date: '2024-01-15',
          exercises: [
            {
              id: 'ex-1',
              slug: 'squat',
              restType: 'base',
              restTime: 90,
              sets: [],
            },
          ],
        },
      ])
      exercisesClientMock.get.mockResolvedValue([{ slug: 'squat', name: 'Squat' }])

      const result = await service.get('user-1', { limit: 20 } as any)

      expect(result.workouts[0].exercises[0]).toEqual({
        id: 'ex-1',
        name: 'Squat',
        restTime: 90,
        restType: 'base',
        sets: [],
      })
    })

    it('maps exercises without name for custom rest type', async () => {
      const service = makeService()

      repositoryMock.get.mockResolvedValue([
        {
          id: '1',
          date: '2024-01-15',
          exercises: [
            {
              id: 'ex-1',
              slug: 'squat',
              restType: 'custom',
              restTime: null,
              sets: [],
            },
          ],
        },
      ])
      exercisesClientMock.get.mockResolvedValue([{ slug: 'squat', name: 'Squat' }])

      const result = await service.get('user-1', { limit: 20 } as any)

      expect(result.workouts[0].exercises[0]).toEqual({
        id: 'ex-1',
        name: 'Squat',
        restType: 'custom',
        sets: [],
      })
    })

    it('returns next_cursor when workouts length reaches limit', async () => {
      const service = makeService()

      const workouts = Array(20).fill({
        id: 'last',
        date: '2024-01-15',
        createdAt: '2024-01-15T10:00:00Z',
        exercises: [],
      })
      repositoryMock.get.mockResolvedValue(workouts)
      exercisesClientMock.get.mockResolvedValue([])
      cursorMock.encodeCursor.mockReturnValue('encoded-cursor')

      const result = await service.get('user-1', { limit: 20 } as any)

      expect(cursorMock.encodeCursor).toHaveBeenCalledWith({
        id: 'last',
        createdAt: '2024-01-15T10:00:00Z',
        date: '2024-01-15',
      })
      expect(result).toEqual({
        workouts: expect.any(Array),
        next_cursor: 'encoded-cursor',
      })
    })

    it('omits next_cursor when workouts length is below limit', async () => {
      const service = makeService()

      repositoryMock.get.mockResolvedValue([{ id: '1', date: '2024-01-15', exercises: [] }])
      exercisesClientMock.get.mockResolvedValue([])

      const result = await service.get('user-1', { limit: 20 } as any)

      expect(cursorMock.encodeCursor).not.toHaveBeenCalled()
      expect(result).toEqual({
        workouts: [{ id: '1', date: '2024-01-15', exercises: [] }],
      })
    })
  })

  describe('getExercises', () => {
    it('returns the exercise history for a known slug', async () => {
      const service = makeService()

      exercisesClientMock.getSlugs.mockResolvedValue(new Set(['squat']))
      repositoryMock.getExercises.mockResolvedValue([
        {
          date: '2024-01-15',
          restType: 'custom',
          restTime: null,
          sets: [{ weight: null, repetitions: null, restTime: 60 }],
        },
      ])

      const result = await service.getExercises('user-1', 'squat')

      expect(exercisesClientMock.getSlugs).toHaveBeenCalled()
      expect(repositoryMock.getExercises).toHaveBeenCalledWith('user-1', 'squat')
      expect(result).toEqual([
        {
          date: '2024-01-15',
          restType: 'custom',
          restTime: null,
          sets: [{ weight: null, repetitions: 0, restTime: 60 }],
        },
      ])
    })

    it('throws BadRequestException for an unknown slug', async () => {
      const service = makeService()

      exercisesClientMock.getSlugs.mockResolvedValue(new Set(['squat']))

      await expect(service.getExercises('user-1', 'unknown')).rejects.toThrow()

      expect(repositoryMock.getExercises).not.toHaveBeenCalled()
    })
  })

  describe('getUserExercises', () => {
    it('returns translated exercises used by the user', async () => {
      const service = makeService()

      repositoryMock.getExerciseSlugs.mockResolvedValue([{ slug: 'squat' }, { slug: 'plank' }])
      exercisesClientMock.get.mockResolvedValue([
        { slug: 'squat', name: 'Squat' },
        { slug: 'plank', name: 'Plank' },
      ])

      const result = await service.getUserExercises('user-1', 'ru')

      expect(exercisesClientMock.get).toHaveBeenCalledWith('ru')
      expect(repositoryMock.getExerciseSlugs).toHaveBeenCalledWith('user-1')
      expect(result).toEqual([
        { slug: 'squat', name: 'Squat' },
        { slug: 'plank', name: 'Plank' },
      ])
    })

    it('returns missing translations as undefined', async () => {
      const service = makeService()

      repositoryMock.getExerciseSlugs.mockResolvedValue([{ slug: 'squat' }])
      exercisesClientMock.get.mockResolvedValue([{ slug: 'plank', name: 'Plank' }])

      const result = await service.getUserExercises('user-1', 'en')

      expect(result).toEqual([undefined])
    })
  })

  describe('getDates', () => {
    it('delegates to the repository', async () => {
      const service = makeService()
      const dates = [{ date: '2024-01-15' }]

      repositoryMock.getDates.mockResolvedValue(dates)

      const result = await service.getDates('user-1')

      expect(repositoryMock.getDates).toHaveBeenCalledWith('user-1')
      expect(result).toEqual(dates)
    })
  })

  describe('delete', () => {
    it('deletes a workout owned by the user', async () => {
      const service = makeService()

      repositoryMock.delete.mockResolvedValue(true)

      await service.delete('user-1', 'workout-1')

      expect(repositoryMock.delete).toHaveBeenCalledWith('user-1', 'workout-1')
    })

    it('throws NotFoundException when the workout is missing', async () => {
      const service = makeService()

      repositoryMock.delete.mockResolvedValue(false)

      await expect(service.delete('user-1', 'workout-1')).rejects.toThrow()
    })
  })

  describe('create', () => {
    it('creates a workout when all slugs are known', async () => {
      const service = makeService()

      exercisesClientMock.getSlugs.mockResolvedValue(new Set(['squat', 'bench']))
      repositoryMock.create.mockResolvedValue({ id: 'workout-1' })

      const result = await service.create('user-1', {
        name: null,
        date: '2024-01-15',
        review: null,
        nextNote: null,
        exercises: [
          {
            slug: 'squat',
            timeMode: 'base',
            restTime: '1:30' as any,
            sets: [{ repetitions: 10, weight: 60, restTime: undefined }],
          },
        ],
      })

      expect(exercisesClientMock.getSlugs).toHaveBeenCalled()
      expect(repositoryMock.create).toHaveBeenCalledWith('user-1', expect.any(Object))
      expect(result).toEqual({ id: 'workout-1' })
    })

    it('passes the workout name to the repository', async () => {
      const service = makeService()

      exercisesClientMock.getSlugs.mockResolvedValue(new Set(['squat']))
      repositoryMock.create.mockResolvedValue({ id: 'workout-1' })

      await service.create('user-1', {
        name: 'Leg day',
        date: '2024-01-15',
        review: null,
        nextNote: null,
        exercises: [
          {
            slug: 'squat',
            timeMode: 'base',
            restTime: 90,
            sets: [{ repetitions: 10, weight: 60, restTime: undefined }],
          },
        ],
      })

      expect(repositoryMock.create).toHaveBeenCalledWith(
        'user-1',
        expect.objectContaining({ name: 'Leg day' }),
      )
    })

    it('passes a null name to the repository', async () => {
      const service = makeService()

      exercisesClientMock.getSlugs.mockResolvedValue(new Set(['squat']))
      repositoryMock.create.mockResolvedValue({ id: 'workout-1' })

      await service.create('user-1', {
        name: null,
        date: '2024-01-15',
        review: null,
        nextNote: null,
        exercises: [
          {
            slug: 'squat',
            timeMode: 'base',
            restTime: 90,
            sets: [{ repetitions: 10, weight: 60, restTime: undefined }],
          },
        ],
      })

      expect(repositoryMock.create).toHaveBeenCalledWith(
        'user-1',
        expect.objectContaining({ name: null }),
      )
    })

    it('throws BadRequestExeption when an unknown slug is used', async () => {
      const service = makeService()

      exercisesClientMock.getSlugs.mockResolvedValue(new Set(['squat']))

      await expect(
        service.create('user-1', {
          name: null,
          date: '2024-01-15',
          review: null,
          nextNote: null,
          exercises: [
            {
              slug: 'unknown',
              timeMode: 'base',
              restTime: '1:30' as any,
              sets: [{ repetitions: 10, weight: 60, restTime: undefined }],
            },
          ],
        }),
      ).rejects.toThrow()

      expect(repositoryMock.create).not.toHaveBeenCalled()
    })
  })
})
