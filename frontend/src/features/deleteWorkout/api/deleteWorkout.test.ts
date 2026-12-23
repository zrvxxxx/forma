import { describe, expect, it, vi } from 'vitest'

import api from '@/shared/api/api'

import deleteWorkout from './deleteWorkout'

vi.mock('@/shared/api/api', () => ({ default: vi.fn() }))

const apiMock = vi.mocked(api)

describe('deleteWorkout', () => {
  it('sends a DELETE request for the workout id', async () => {
    apiMock.mockResolvedValue({ success: true, data: null, status: 204 })

    const result = await deleteWorkout('workout-1')

    expect(apiMock).toHaveBeenCalledWith('workouts/workout-1', { method: 'DELETE' })
    expect(result).toEqual({ success: true, data: null, status: 204 })
  })
})
