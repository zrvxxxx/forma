import { describe, expect, it, vi } from 'vitest'

import api from '@/shared/api/api'

import workoutApi from './workoutApi'

vi.mock('@/shared/api/api', () => ({ default: vi.fn() }))

const apiMock = vi.mocked(api)

describe('workoutApi', () => {
  it('requests a single workout by id and language', async () => {
    await workoutApi.get('workout-1', 'en')

    expect(apiMock).toHaveBeenCalledWith('workouts/workout-1?lang=en')
  })

  it('requests workouts with the default limit and language', async () => {
    await workoutApi.getAll(null, 'en')

    expect(apiMock).toHaveBeenCalledWith('workouts?limit=20&lang=en')
  })

  it('includes the cursor and custom limit when provided', async () => {
    await workoutApi.getAll('cursor-1', 'ru', 5)

    expect(apiMock).toHaveBeenCalledWith('workouts?limit=5&lang=ru&cursor=cursor-1')
  })

  it('requests the current user workout dates', async () => {
    await workoutApi.getMyDates()

    expect(apiMock).toHaveBeenCalledWith('workouts/dates')
  })
})
