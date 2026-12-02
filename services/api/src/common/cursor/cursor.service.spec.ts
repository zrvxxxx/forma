import { BadRequestException } from '@nestjs/common'
import type { ConfigService } from '@nestjs/config'
import { describe, expect, it } from 'vitest'

import { Cursor } from './cursor.service.js'

const makeConfig = (key = Buffer.alloc(32, 1).toString('base64')) =>
  ({ getOrThrow: () => key }) as unknown as ConfigService

describe('Cursor', () => {
  it('encodes and decodes a payload', () => {
    const cursor = new Cursor(makeConfig())
    const payload = { date: '2024-01-15', createdAt: '2024-01-15T10:00:00Z' }

    const encoded = cursor.encodeCursor(payload)

    expect(cursor.decodeCursor(encoded)).toEqual(payload)
  })

  it('produces a different cursor for the same payload', () => {
    const cursor = new Cursor(makeConfig())

    expect(cursor.encodeCursor({ a: 1 })).not.toBe(cursor.encodeCursor({ a: 1 }))
  })

  it('throws when the key is not 32 bytes', () => {
    expect(() => new Cursor(makeConfig(Buffer.alloc(16).toString('base64')))).toThrow(
      'CURSOR_KEY must be 32 bytes (base64-encoded)',
    )
  })

  it('throws BadRequestException for an invalid cursor', () => {
    const cursor = new Cursor(makeConfig())

    expect(() => cursor.decodeCursor('not-a-valid-cursor')).toThrow(BadRequestException)
  })

  it('throws when decoding a cursor encoded with another key', () => {
    const first = new Cursor(makeConfig(Buffer.alloc(32, 1).toString('base64')))
    const second = new Cursor(makeConfig(Buffer.alloc(32, 2).toString('base64')))

    expect(() => second.decodeCursor(first.encodeCursor({ a: 1 }))).toThrow(BadRequestException)
  })
})
