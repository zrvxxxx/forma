import { describe, expect, it } from 'vitest'

import { NoteTextAreaSchema } from './schema.js'

describe('NoteTextAreaSchema', () => {
  it('accepts a valid note', () => {
    const result = NoteTextAreaSchema.safeParse({ note: 'Add weight next time' })

    expect(result.success).toBe(true)
  })

  it('rejects an empty note', () => {
    const result = NoteTextAreaSchema.safeParse({ note: '' })

    expect(result.success).toBe(false)
  })

  it('rejects a note longer than 500 characters', () => {
    const result = NoteTextAreaSchema.safeParse({ note: 'a'.repeat(501) })

    expect(result.success).toBe(false)
  })
})
