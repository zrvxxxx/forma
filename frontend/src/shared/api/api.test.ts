import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import api, { syncCsrfToken } from './api'

const jsonResponse = (data: unknown, status = 200) => ({
  status,
  headers: new Headers({ 'content-type': 'application/json' }),
  json: () => Promise.resolve(data),
})

describe('api', () => {
  beforeEach(() => {
    syncCsrfToken(null)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('sends a GET request to the versioned endpoint', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ success: true, data: [] }))
    vi.stubGlobal('fetch', fetchMock)

    const result = await api('workouts?limit=20')

    expect(result).toEqual({ success: true, data: [] })
    const [url, config] = fetchMock.mock.calls[0]
    expect(url).toBe('/api/v1/workouts?limit=20')
    expect(config.method).toBe('GET')
    expect(config.credentials).toBe('include')
    expect(config.headers.get('Content-Type')).toContain('application/json')
    expect(config.headers.get('x-csrf-token')).toBeNull()
  })

  it('adds the CSRF token and body to mutating requests', async () => {
    syncCsrfToken('token-1')
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ success: true }))
    vi.stubGlobal('fetch', fetchMock)

    await api('workouts', { method: 'POST', body: '{"name":"Leg day"}' })

    const config = fetchMock.mock.calls[0][1]
    expect(config.headers.get('x-csrf-token')).toBe('token-1')
    expect(config.body).toBe('{"name":"Leg day"}')
  })

  it('omits the body when none is provided', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ success: true }))
    vi.stubGlobal('fetch', fetchMock)

    await api('workouts')

    expect(fetchMock.mock.calls[0][1].body).toBeUndefined()
  })

  it('reports a server error when the response is not JSON', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        status: 502,
        headers: new Headers({ 'content-type': 'text/html' }),
      }),
    )

    const result = await api('workouts')

    expect(result).toMatchObject({ success: false, code: 'SERVER_ERROR', status: 502 })
  })

  it('treats a 204 response as a successful empty result', async () => {
    const json = vi.fn()
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        status: 204,
        headers: new Headers(),
        json,
      }),
    )

    const result = await api('workouts/workout-1', { method: 'DELETE' })

    expect(result).toEqual({ success: true, data: null, status: 204 })
    expect(json).not.toHaveBeenCalled()
  })

  it('treats an empty response body as a successful empty result', async () => {
    const json = vi.fn()
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        status: 200,
        headers: new Headers({ 'content-length': '0' }),
        json,
      }),
    )

    const result = await api('workouts')

    expect(result).toEqual({ success: true, data: null, status: 200 })
    expect(json).not.toHaveBeenCalled()
  })

  it('passes through an unsuccessful JSON response', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          jsonResponse({ success: false, message: 'nope', code: 'BAD_REQUEST' }, 400),
        ),
    )

    const result = await api('workouts')

    expect(result).toEqual({
      success: false,
      message: 'nope',
      code: 'BAD_REQUEST',
      status: 400,
    })
  })

  it('reports an aborted request', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue({ name: 'AbortError' }))

    const result = await api('workouts')

    expect(result).toMatchObject({ success: false, code: 'ABORT_ERROR', status: 0 })
  })

  it('reports a network error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('boom')))

    const result = await api('workouts')

    expect(result).toMatchObject({ success: false, code: 'NETWORK_ERROR', status: 0 })
  })
})
