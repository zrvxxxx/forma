import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { ExercisesClient } from './exercises.client.js'
import { ExercisesController } from './exercises.controller.js'

const clientMock = {
  get: vi.fn(),
}

const makeController = () => new ExercisesController(clientMock as unknown as ExercisesClient)

describe('ExercisesController', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns the exercises from the client', async () => {
    const controller = makeController()
    clientMock.get.mockResolvedValue([{ slug: 'squat', name: 'Squat' }])

    const result = await controller.getWithGroups({ lang: 'en' })

    expect(clientMock.get).toHaveBeenCalledWith('en', undefined)
    expect(result).toEqual({ success: true, data: [{ slug: 'squat', name: 'Squat' }] })
  })

  it('passes the include option to the client', async () => {
    const controller = makeController()
    const exercises = [{ slug: 'squat', name: 'Squat', group: 'legs', role: 'agonist' }]
    clientMock.get.mockResolvedValue(exercises)

    const result = await controller.getWithGroups({ lang: 'ru', include: 'groups' })

    expect(clientMock.get).toHaveBeenCalledWith('ru', 'groups')
    expect(result).toEqual({ success: true, data: exercises })
  })
})
