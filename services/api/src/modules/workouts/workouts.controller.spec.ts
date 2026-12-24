import { beforeEach, describe, expect, it, vi } from 'vitest'

import { WorkoutsController } from './workouts.controller.js'
import type { WorkoutsService } from './workouts.service.js'

const serviceMock = {
  get: vi.fn(),
  getAll: vi.fn(),
  getDates: vi.fn(),
  getExercises: vi.fn(),
  create: vi.fn(),
  delete: vi.fn(),
}

const makeController = () => new WorkoutsController(serviceMock as unknown as WorkoutsService)

describe('WorkoutsController', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('findAllMy returns the workouts of the session user', async () => {
    const controller = makeController()
    serviceMock.getAll.mockResolvedValue({ workouts: [{ id: 'w-1' }] })

    const result = await controller.findAllMy({ limit: 20, lang: 'en' }, { userId: 'user-1' })

    expect(serviceMock.getAll).toHaveBeenCalledWith('user-1', { limit: 20, lang: 'en' })
    expect(result).toEqual({ success: true, data: { workouts: [{ id: 'w-1' }] } })
  })

  it('get returns a workout of the session user', async () => {
    const controller = makeController()
    serviceMock.get.mockResolvedValue({ id: 'w-1' })

    const result = await controller.get('w-1', { limit: 20, lang: 'en' }, { userId: 'user-1' })

    expect(serviceMock.get).toHaveBeenCalledWith('user-1', 'w-1', 'en')
    expect(result).toEqual({ success: true, data: { id: 'w-1' } })
  })

  it('getMyDates returns the dates of the session user', async () => {
    const controller = makeController()
    serviceMock.getDates.mockResolvedValue([{ date: '2024-01-15' }])

    const result = await controller.getMyDates({ userId: 'user-1' })

    expect(serviceMock.getDates).toHaveBeenCalledWith('user-1')
    expect(result).toEqual({ success: true, data: [{ date: '2024-01-15' }] })
  })

  it('getExercises returns the exercise history of the session user', async () => {
    const controller = makeController()
    const history = [{ date: '2024-01-15', sets: [] }]
    serviceMock.getExercises.mockResolvedValue(history)

    const result = await controller.getExercises({ slug: 'squat' }, { userId: 'user-1' })

    expect(serviceMock.getExercises).toHaveBeenCalledWith('user-1', 'squat')
    expect(result).toEqual({ success: true, data: history })
  })

  it('create creates a workout for the session user', async () => {
    const controller = makeController()
    const dto = {
      name: 'Leg day',
      date: '2024-01-15',
      review: null,
      nextNote: null,
      exercises: [],
    }

    const result = await controller.create(dto, { userId: 'user-1' })

    expect(serviceMock.create).toHaveBeenCalledWith('user-1', dto)
    expect(serviceMock.create).toHaveBeenCalledWith(
      'user-1',
      expect.objectContaining({ name: 'Leg day' }),
    )
    expect(result).toEqual({ success: true })
  })

  it('delete removes a workout of the session user', async () => {
    const controller = makeController()

    const result = await controller.delete('w-1', { userId: 'user-1' })

    expect(serviceMock.delete).toHaveBeenCalledWith('user-1', 'w-1')
    expect(result).toEqual({ success: true })
  })
})
