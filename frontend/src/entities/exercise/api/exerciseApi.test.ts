import { describe, expect, it, vi } from 'vitest'

import api from '@/shared/api/api'

import exerciseApi from './exerciseApi'

vi.mock('@/shared/api/api', () => ({ default: vi.fn() }))

const apiMock = vi.mocked(api)

describe('exerciseApi', () => {
  it('requests exercises for the given language', async () => {
    await exerciseApi.get('ru')

    expect(apiMock).toHaveBeenCalledWith('exercises?lang=ru')
  })
})
