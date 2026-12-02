import { describe, expect, it } from 'vitest'

import timeParser from './timeParser'

describe('timeParser', () => {
  it('parses numeric seconds', () => {
    expect(timeParser(90)).toEqual({ minutes: '01', seconds: '30' })
  })

  it('parses numeric strings', () => {
    expect(timeParser('125')).toEqual({ minutes: '02', seconds: '05' })
  })

  it('pads single-digit values', () => {
    expect(timeParser(5)).toEqual({ minutes: '00', seconds: '05' })
  })

  it('returns undefined for non-numeric input', () => {
    expect(timeParser('abc')).toBeUndefined()
  })
})
