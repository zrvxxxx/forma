import {
  BadGatewayException,
  GatewayTimeoutException,
  InternalServerErrorException,
} from '@nestjs/common'
import type { ConfigService } from '@nestjs/config'
import type { ClsService } from 'nestjs-cls'
import type { PinoLogger } from 'nestjs-pino'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { CacheKeys } from '../../core/cache/cache-key.js'
import type { CacheService } from '../../core/cache/cache.service.js'

import { ExercisesClient } from './exercises.client.js'

const config = { getOrThrow: (key: string) => `value:${key}` } as unknown as ConfigService
const cls = { getId: () => 'req-1' } as unknown as ClsService

const makeCache = () => ({ get: vi.fn(), set: vi.fn() })

const makeClient = (cache: ReturnType<typeof makeCache>) =>
  new ExercisesClient(config, cache as unknown as CacheService, cls, {
    error: vi.fn(),
  } as unknown as PinoLogger)

const jsonResponse = (data: unknown) => ({
  ok: true,
  json: () => Promise.resolve({ data }),
})

describe('ExercisesClient', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('returns a cached value without fetching', async () => {
    const cache = makeCache()
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    cache.get.mockReturnValue([{ slug: 'squat', name: 'Squat' }])

    const result = await makeClient(cache).getExercises('en')

    expect(result).toEqual([{ slug: 'squat', name: 'Squat' }])
    expect(cache.get).toHaveBeenCalledWith(CacheKeys.exercises('en'))
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('fetches, caches and returns the translations', async () => {
    const cache = makeCache()
    const data = [{ slug: 'squat', name: 'Squat' }]
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse(data)))

    const result = await makeClient(cache).getExercises('ru')

    expect(result).toEqual(data)
    expect(cache.set).toHaveBeenCalledWith(CacheKeys.exercises('ru'), data, 60_000_000)
  })

  it('requests and caches exercises with groups', async () => {
    const cache = makeCache()
    const data = [{ slug: 'squat', name: 'Squat', group: 'legs', role: 'agonist' }]
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(data))
    vi.stubGlobal('fetch', fetchMock)

    const result = await makeClient(cache).getExercises('en', 'groups')

    expect(result).toEqual(data)
    expect(fetchMock).toHaveBeenCalledWith(
      'value:EXERCISE_LIBRARY_URL/api/v1/exercises?lang=en&include=groups',
      expect.any(Object),
    )
    expect(cache.set).toHaveBeenCalledWith(CacheKeys.exercises('en', 'groups'), data, 60_000_000)
  })

  it('requests and caches exercise info by slug', async () => {
    const cache = makeCache()
    const data = { slug: 'squat', name: 'Squat', videoUrl: null, muscles: [] }
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(data))
    vi.stubGlobal('fetch', fetchMock)

    const result = await makeClient(cache).getExercise('ru', 'squat')

    expect(result).toEqual(data)
    expect(fetchMock).toHaveBeenCalledWith(
      'value:EXERCISE_LIBRARY_URL/api/v1/exercises/squat?lang=ru',
      expect.any(Object),
    )
    expect(cache.set).toHaveBeenCalledWith(CacheKeys.exercise('ru', 'squat'), data, 60_000_000)
  })

  it('throws InternalServerErrorException when the service rejects the key', async () => {
    const cache = makeCache()
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 401 }))

    await expect(makeClient(cache).getExercises('en')).rejects.toThrow(InternalServerErrorException)
  })

  it('throws BadGatewayException on another non-ok response', async () => {
    const cache = makeCache()
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }))

    await expect(makeClient(cache).getExercises('en')).rejects.toThrow(BadGatewayException)
  })

  it('throws GatewayTimeoutException on a timeout', async () => {
    const cache = makeCache()
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new DOMException('timeout', 'TimeoutError')))

    await expect(makeClient(cache).getExercises('en')).rejects.toThrow(GatewayTimeoutException)
  })

  it('throws BadGatewayException on a network error', async () => {
    const cache = makeCache()
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('network')))

    await expect(makeClient(cache).getExercises('en')).rejects.toThrow(BadGatewayException)
  })

  it('throws InternalServerErrorException on an unexpected error', async () => {
    const cache = makeCache()
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('boom')))

    await expect(makeClient(cache).getExercises('en')).rejects.toThrow(InternalServerErrorException)
  })

  it('getSlugs returns a set of exercise slugs', async () => {
    const cache = makeCache()
    const data = [
      { slug: 'squat', name: 'Squat' },
      { slug: 'bench', name: 'Bench' },
    ]
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse(data)))

    const result = await makeClient(cache).getSlugs()

    expect(result).toEqual(new Set(['squat', 'bench']))
  })
})
