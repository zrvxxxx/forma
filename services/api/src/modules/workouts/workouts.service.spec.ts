import { InternalServerErrorException, NotFoundException } from '@nestjs/common'
import { PinoLogger } from 'nestjs-pino'
import { describe, expect, it, vi } from 'vitest'

import type { Cursor } from '#cursor/cursor.service.js'

import type { ExercisesClient } from '../exercises/exercises.client.js'

import type { WorkoutsRepository } from './workouts.repository.js'
import { WorkoutsService } from './workouts.service.js'

const repositoryMock = {
  get: vi.fn(),
  getAll: vi.fn(),
  getExercises: vi.fn(),
  getExerciseSlugs: vi.fn(),
  getDates: vi.fn(),
  create: vi.fn(),
  delete: vi.fn(),
}

const exercisesClientMock = {
  getExercises: vi.fn(),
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
    it('returns a workout with translated exercises and groups', async () => {
      const service = makeService()

      repositoryMock.get.mockResolvedValue({
        id: 'w-1',
        name: 'Leg day',
        review: 'Felt strong',
        nextNote: 'Add weight',
        createdAt: '2024-01-15T10:00:00Z',
        date: '2024-01-15',
        exercises: [
          {
            id: 'ex-1',
            slug: 'squat',
            restType: 'base',
            restTime: 90,
            sets: [{ id: 's-1', weight: 60, repetitions: 10, restTime: null }],
          },
        ],
      })
      exercisesClientMock.getExercises.mockResolvedValue([
        { slug: 'squat', name: 'Squat', group: 'legs', role: 'agonist' },
        { slug: 'squat', name: 'Squat', group: 'core', role: 'stabilizer' },
        { slug: 'bench', name: 'Bench', group: 'chest', role: 'agonist' },
      ])

      const result = await service.get('user-1', 'w-1', 'ru')

      expect(repositoryMock.get).toHaveBeenCalledWith('user-1', 'w-1')
      expect(exercisesClientMock.getExercises).toHaveBeenCalledWith('ru', 'groups')
      expect(result).toEqual({
        id: 'w-1',
        name: 'Leg day',
        review: 'Felt strong',
        nextNote: 'Add weight',
        createdAt: '2024-01-15T10:00:00Z',
        date: '2024-01-15',
        exercises: [
          {
            id: 'ex-1',
            name: 'Squat',
            restTime: 90,
            restType: 'base',
            sets: [{ id: 's-1', weight: 60, repetitions: 10, restTime: null }],
            groups: [
              { group: 'legs', role: 'agonist' },
              { group: 'core', role: 'stabilizer' },
            ],
          },
        ],
      })
    })

    it('omits rest time for a custom rest type', async () => {
      const service = makeService()

      repositoryMock.get.mockResolvedValue({
        id: 'w-1',
        name: null,
        review: null,
        nextNote: null,
        createdAt: '2024-01-15T10:00:00Z',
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
      })
      exercisesClientMock.getExercises.mockResolvedValue([
        { slug: 'squat', name: 'Squat', group: 'legs', role: 'agonist' },
      ])

      const result = await service.get('user-1', 'w-1', 'en')

      expect(result.exercises[0]).toEqual({
        id: 'ex-1',
        name: 'Squat',
        restType: 'custom',
        sets: [],
        groups: [{ group: 'legs', role: 'agonist' }],
      })
      expect(result.exercises[0]).not.toHaveProperty('restTime')
    })

    it('throws NotFoundException when the workout is missing', async () => {
      const service = makeService()

      repositoryMock.get.mockResolvedValue(null)

      await expect(service.get('user-1', 'w-1', 'en')).rejects.toThrow(NotFoundException)
      expect(exercisesClientMock.getExercises).not.toHaveBeenCalled()
    })
  })

  describe('getAll', () => {
    it('returns workouts without cursor when no cursor is provided', async () => {
      const service = makeService()

      repositoryMock.getAll.mockResolvedValue([
        {
          id: '1',
          name: 'Leg day',
          review: 'Felt strong',
          nextNote: 'Add weight',
          createdAt: '2024-01-15T10:00:00Z',
          date: '2024-01-15',
          exercises: [],
        },
      ])
      exercisesClientMock.getExercises.mockResolvedValue([{ slug: 'squat', name: 'Squat' }])

      const result = await service.getAll('user-1', { limit: 20, lang: 'en' })

      expect(repositoryMock.getAll).toHaveBeenCalledWith('user-1', {
        limit: 20,
        cursor: null,
      })
      expect(exercisesClientMock.getExercises).toHaveBeenCalledWith('en')
      expect(result).toEqual({
        workouts: [
          {
            id: '1',
            name: 'Leg day',
            review: 'Felt strong',
            nextNote: 'Add weight',
            date: '2024-01-15',
            exercises: [],
          },
        ],
      })
      expect(cursorMock.decodeCursor).not.toHaveBeenCalled()
      expect(cursorMock.encodeCursor).not.toHaveBeenCalled()
    })

    it('preserves a null workout name', async () => {
      const service = makeService()

      repositoryMock.getAll.mockResolvedValue([
        {
          id: '1',
          name: null,
          review: null,
          nextNote: null,
          createdAt: '2024-01-15T10:00:00Z',
          date: '2024-01-15',
          exercises: [],
        },
      ])
      exercisesClientMock.getExercises.mockResolvedValue([])

      const result = await service.getAll('user-1', { limit: 20, lang: 'en' })

      expect(result.workouts[0].name).toBeNull()
    })

    it('decodes and passes cursor when provided', async () => {
      const service = makeService()

      repositoryMock.getAll.mockResolvedValue([])
      exercisesClientMock.getExercises.mockResolvedValue([])
      cursorMock.decodeCursor.mockReturnValue({
        date: '2024-01-10',
        createdAt: '2024-01-10T10:00:00Z',
        id: '0',
      })

      const result = await service.getAll('user-1', {
        limit: 20,
        cursor: 'some-cursor',
        lang: 'en',
      })

      expect(cursorMock.decodeCursor).toHaveBeenCalledWith('some-cursor')
      expect(repositoryMock.getAll).toHaveBeenCalledWith('user-1', {
        limit: 20,
        cursor: { date: '2024-01-10', createdAt: '2024-01-10T10:00:00Z', id: '0' },
      })
      expect(result).toEqual({ workouts: [] })
    })

    it('throws InternalServerErrorException when repository returns no workouts', async () => {
      const service = makeService()

      repositoryMock.getAll.mockResolvedValue(null)

      await expect(service.getAll('user-1', { limit: 20, lang: 'en' })).rejects.toThrow(
        InternalServerErrorException,
      )
    })

    it('maps exercises with translations for base rest type', async () => {
      const service = makeService()

      repositoryMock.getAll.mockResolvedValue([
        {
          id: '1',
          name: 'Leg day',
          review: null,
          nextNote: null,
          createdAt: '2024-01-15T10:00:00Z',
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
      exercisesClientMock.getExercises.mockResolvedValue([{ slug: 'squat', name: 'Squat' }])

      const result = await service.getAll('user-1', { limit: 20, lang: 'en' })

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

      repositoryMock.getAll.mockResolvedValue([
        {
          id: '1',
          name: 'Leg day',
          review: null,
          nextNote: null,
          createdAt: '2024-01-15T10:00:00Z',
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
      exercisesClientMock.getExercises.mockResolvedValue([{ slug: 'squat', name: 'Squat' }])

      const result = await service.getAll('user-1', { limit: 20, lang: 'en' })

      expect(result.workouts[0].exercises[0]).toEqual({
        id: 'ex-1',
        name: 'Squat',
        restType: 'custom',
        sets: [],
      })
      expect(result.workouts[0].exercises[0]).not.toHaveProperty('restTime')
    })

    it('returns next_cursor when workouts length reaches limit', async () => {
      const service = makeService()

      const workouts = Array.from({ length: 20 }, (_, index) => ({
        id: index === 19 ? 'last' : `w-${index}`,
        name: 'Leg day',
        review: null,
        nextNote: null,
        createdAt: '2024-01-15T10:00:00Z',
        date: '2024-01-15',
        exercises: [],
      }))
      repositoryMock.getAll.mockResolvedValue(workouts)
      exercisesClientMock.getExercises.mockResolvedValue([])
      cursorMock.encodeCursor.mockReturnValue('encoded-cursor')

      const result = await service.getAll('user-1', { limit: 20, lang: 'en' })

      expect(cursorMock.encodeCursor).toHaveBeenCalledWith({
        id: 'last',
        createdAt: '2024-01-15T10:00:00Z',
        date: '2024-01-15',
      })
      expect(result).toEqual({
        workouts: expect.any(Array),
        next_cursor: 'encoded-cursor',
      })
      expect(result.workouts).toHaveLength(20)
    })

    it('omits next_cursor when workouts length is below limit', async () => {
      const service = makeService()

      repositoryMock.getAll.mockResolvedValue([
        {
          id: '1',
          name: 'Leg day',
          review: null,
          nextNote: null,
          createdAt: '2024-01-15T10:00:00Z',
          date: '2024-01-15',
          exercises: [],
        },
      ])
      exercisesClientMock.getExercises.mockResolvedValue([])

      const result = await service.getAll('user-1', { limit: 20, lang: 'en' })

      expect(cursorMock.encodeCursor).not.toHaveBeenCalled()
      expect(result).toEqual({
        workouts: [
          {
            id: '1',
            name: 'Leg day',
            review: null,
            nextNote: null,
            date: '2024-01-15',
            exercises: [],
          },
        ],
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
          slug: 'squat',
          name: 'Leg day',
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
          slug: 'squat',
          name: 'Leg day',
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
      exercisesClientMock.getExercises.mockResolvedValue([
        { slug: 'squat', name: 'Squat' },
        { slug: 'plank', name: 'Plank' },
      ])

      const result = await service.getUserExercises('user-1', 'ru')

      expect(exercisesClientMock.getExercises).toHaveBeenCalledWith('ru')
      expect(repositoryMock.getExerciseSlugs).toHaveBeenCalledWith('user-1')
      expect(result).toEqual([
        { slug: 'squat', name: 'Squat' },
        { slug: 'plank', name: 'Plank' },
      ])
    })

    it('returns missing translations as undefined', async () => {
      const service = makeService()

      repositoryMock.getExerciseSlugs.mockResolvedValue([{ slug: 'squat' }])
      exercisesClientMock.getExercises.mockResolvedValue([{ slug: 'plank', name: 'Plank' }])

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
