import { describe, expect, it, vi } from 'vitest'

import { UsersController } from './users.controller.js'
import type { UsersService } from './users.service.js'

const serviceMock = {
  getExercises: vi.fn(),
}

const makeController = () => new UsersController(serviceMock as unknown as UsersService)

describe('UsersController', () => {
  it('getMyExercises returns the exercises of the session user', async () => {
    const controller = makeController()
    const exercises = [{ slug: 'squat', name: 'Squat' }]
    serviceMock.getExercises.mockResolvedValue(exercises)

    const result = await controller.getMyExercises({ lang: 'ru' }, { userId: 'user-1' })

    expect(serviceMock.getExercises).toHaveBeenCalledWith('user-1', 'ru')
    expect(result).toEqual({ success: true, data: exercises })
  })
})
