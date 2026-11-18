import { describe, expect, it } from 'vitest'

import parser from './parser.js'

describe('parser', () => {
  it('splits a string by the default delimiter', () => {
    expect(parser('10!60')).toEqual({ first: '10', second: '60' })
  })

  it('splits a string by a custom delimiter', () => {
    expect(parser('01:30', ':')).toEqual({ first: '01', second: '30' })
  })

  it('returns empty strings when a part is missing', () => {
    expect(parser('10')).toEqual({ first: '10', second: '' })
    expect(parser('!60')).toEqual({ first: '', second: '60' })
  })

  it('returns empty strings for an empty input', () => {
    expect(parser('')).toEqual({ first: '', second: '' })
  })
})
