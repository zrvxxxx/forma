import { describe, expect, it } from 'vitest'

import { ApiError } from './ApiError'

describe('ApiError', () => {
  it('stores the message, code and status', () => {
    const error = new ApiError('Not found', 'NOT_FOUND', 404)

    expect(error).toBeInstanceOf(Error)
    expect(error.message).toBe('Not found')
    expect(error.code).toBe('NOT_FOUND')
    expect(error.status).toBe(404)
  })
})
