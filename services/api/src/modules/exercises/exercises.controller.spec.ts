import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { ExercisesClient } from './exercises.client.js'
import { ExercisesController } from './exercises.controller.js'

const clientMock = {
  getExercises: vi.fn(),
  getExercise: vi.fn(),
}

const makeController = () => new ExercisesController(clientMock as unknown as ExercisesClient)

describe('ExercisesController', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns the exercises from the client', async () => {
    const controller = makeController()
    clientMock.getExercises.mockResolvedValue([{ slug: 'squat', name: 'Squat' }])

    const result = await controller.getWithGroups({ lang: 'en' })

    expect(clientMock.getExercises).toHaveBeenCalledWith('en', undefined)
    expect(result).toEqual({ success: true, data: [{ slug: 'squat', name: 'Squat' }] })
  })

  it('passes the include option to the client', async () => {
    const controller = makeController()
    const exercises = [{ slug: 'squat', name: 'Squat', group: 'legs', role: 'agonist' }]
    clientMock.getExercises.mockResolvedValue(exercises)

    const result = await controller.getWithGroups({ lang: 'ru', include: 'groups' })

    expect(clientMock.getExercises).toHaveBeenCalledWith('ru', 'groups')
    expect(result).toEqual({ success: true, data: exercises })
  })

  it('returns exercise info from the client', async () => {
    const controller = makeController()
    const exercise = { slug: 'squat', name: 'Squat', videoUrl: null, muscles: [] }
    clientMock.getExercise.mockResolvedValue(exercise)

    const result = await controller.getExercise({ slug: 'squat' }, { lang: 'ru' })

    expect(clientMock.getExercise).toHaveBeenCalledWith('ru', 'squat')
    expect(result).toEqual({ success: true, data: exercise })
  })
})
