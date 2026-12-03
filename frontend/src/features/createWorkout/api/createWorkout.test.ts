import { describe, expect, it, vi } from 'vitest'

import api from '@/shared/api/api'

import createWorkout from './createWorkout'

vi.mock('@/shared/api/api', () => ({ default: vi.fn() }))

const apiMock = vi.mocked(api)

describe('createWorkout', () => {
  it('posts the workout with the idempotency key', async () => {
    const data = { name: 'Leg day' }

    await createWorkout(data, 'key-1')

    expect(apiMock).toHaveBeenCalledWith('workouts', {
      method: 'POST',
      headers: { 'idempotency-key': 'key-1' },
      body: JSON.stringify(data),
    })
  })
})
