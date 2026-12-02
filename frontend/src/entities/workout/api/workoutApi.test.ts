import { describe, expect, it, vi } from 'vitest'

import api from '@/shared/api/api'

import workoutApi from './workoutApi'

vi.mock('@/shared/api/api', () => ({ default: vi.fn() }))

const apiMock = vi.mocked(api)

describe('workoutApi', () => {
  it('requests workouts with the default limit and language', async () => {
    await workoutApi.get(null, 'en')

    expect(apiMock).toHaveBeenCalledWith('workouts?limit=20&lang=en')
  })

  it('includes the cursor and custom limit when provided', async () => {
    await workoutApi.get('cursor-1', 'ru', 5)

    expect(apiMock).toHaveBeenCalledWith('workouts?limit=5&lang=ru&cursor=cursor-1')
  })
})
