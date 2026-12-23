import { beforeEach, describe, expect, it, vi } from 'vitest'

import api from '@/shared/api/api'

import exerciseApi from './exerciseApi'

vi.mock('@/shared/api/api', () => ({ default: vi.fn() }))

const apiMock = vi.mocked(api)

describe('exerciseApi', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('requests exercises for the given language', async () => {
    await exerciseApi.get('ru')

    expect(apiMock).toHaveBeenCalledWith('exercises?lang=ru')
  })

  it('requests exercises with groups', async () => {
    await exerciseApi.get('en', ['groups'])

    expect(apiMock).toHaveBeenCalledWith('exercises?lang=en&include=groups')
  })

  it('omits the include parameter for an empty include list', async () => {
    await exerciseApi.get('en', [])

    expect(apiMock).toHaveBeenCalledWith('exercises?lang=en')
  })

  it('requests the exercise info for the given language and slug', async () => {
    await exerciseApi.getExercise('en', 'squat')

    expect(apiMock).toHaveBeenCalledWith('exercises/squat?lang=en')
  })

  it('requests the current user exercises for the given language', async () => {
    await exerciseApi.getMy('en')

    expect(apiMock).toHaveBeenCalledWith('users/me/exercises?lang=en')
  })

  it('requests history for the given exercise slug', async () => {
    await exerciseApi.getHistory('squat')

    expect(apiMock).toHaveBeenCalledWith('workouts/exercises/squat')
  })
})
