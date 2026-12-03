import { describe, expect, it, vi } from 'vitest'

import type { ExercisesClient } from './exercises.client.js'
import { ExercisesController } from './exercises.controller.js'

const clientMock = {
  get: vi.fn(),
}

const makeController = () => new ExercisesController(clientMock as unknown as ExercisesClient)

describe('ExercisesController', () => {
  it('returns the exercises from the client', async () => {
    const controller = makeController()
    clientMock.get.mockResolvedValue([{ slug: 'squat', name: 'Squat' }])

    const result = await controller.get({ lang: 'en' })

    expect(clientMock.get).toHaveBeenCalledWith('en')
    expect(result).toEqual({ success: true, data: [{ slug: 'squat', name: 'Squat' }] })
  })
})
