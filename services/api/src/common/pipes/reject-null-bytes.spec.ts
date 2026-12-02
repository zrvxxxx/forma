import { BadRequestException } from '@nestjs/common'
import type { ArgumentMetadata } from '@nestjs/common'
import { describe, expect, it } from 'vitest'

import { RejectNullBytesPipe } from './reject-null-bytes.js'

const bodyMeta: ArgumentMetadata = { type: 'body' }
const customMeta: ArgumentMetadata = { type: 'custom' }

const pipe = new RejectNullBytesPipe()

describe('RejectNullBytesPipe', () => {
  it('passes clean values through unchanged', () => {
    const value = { name: 'Alice', tags: ['a', 'b'], nested: { x: 'y' } }

    expect(pipe.transform(value, bodyMeta)).toBe(value)
  })

  it('rejects null bytes in strings', () => {
    expect(() => pipe.transform({ name: 'a\0b' }, bodyMeta)).toThrow(BadRequestException)
  })

  it('rejects null bytes in object keys', () => {
    expect(() => pipe.transform({ 'a\0b': 'x' }, bodyMeta)).toThrow(BadRequestException)
  })

  it('rejects null bytes nested in arrays', () => {
    expect(() => pipe.transform({ items: ['ok', 'bad\0'] }, bodyMeta)).toThrow(BadRequestException)
  })

  it('ignores custom metadata values', () => {
    const value = 'a\0b'

    expect(pipe.transform(value, customMeta)).toBe(value)
  })

  it('rejects payloads nested too deeply', () => {
    let value: unknown = 'leaf'
    for (let i = 0; i < 40; i += 1) {
      value = { nested: value }
    }

    expect(() => pipe.transform(value, bodyMeta)).toThrow(BadRequestException)
  })

  it('ignores non-plain objects such as dates', () => {
    const value = { createdAt: new Date() }

    expect(pipe.transform(value, bodyMeta)).toBe(value)
  })
})
