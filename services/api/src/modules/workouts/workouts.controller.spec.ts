import { describe, expect, it, vi } from 'vitest'

import { WorkoutsController } from './workouts.controller.js'
import type { WorkoutsService } from './workouts.service.js'

const serviceMock = {
  get: vi.fn(),
  create: vi.fn(),
}

const makeController = () => new WorkoutsController(serviceMock as unknown as WorkoutsService)

describe('WorkoutsController', () => {
  it('get returns the workouts of the session user', async () => {
    const controller = makeController()
    serviceMock.get.mockResolvedValue([{ id: 'w-1' }])

    const result = await controller.get({ limit: 20, lang: 'en' }, { userId: 'user-1' })

    expect(serviceMock.get).toHaveBeenCalledWith('user-1', { limit: 20, lang: 'en' })
    expect(result).toEqual({ success: true, data: [{ id: 'w-1' }] })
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
})
