import { BadRequestException } from '@nestjs/common'
import { describe, expect, it } from 'vitest'
import { z } from 'zod'

import { ZodPipe } from './zod.js'

const schema = z.object({
  name: z.string().min(3),
  age: z.coerce.number().positive(),
})

describe('ZodPipe', () => {
  it('returns validated data when input is valid', () => {
    const pipe = new ZodPipe(schema)

    const result = pipe.transform({ name: 'Alice', age: '30' })

    expect(result).toEqual({ name: 'Alice', age: 30 })
  })

  it('throws BadRequestException when input is invalid', () => {
    const pipe = new ZodPipe(schema)

    expect(() => pipe.transform({ name: 'Al', age: '-5' })).toThrow(
      BadRequestException,
    )
  })

  it('includes validation issues in the exception message', () => {
    const pipe = new ZodPipe(schema)

    try {
      pipe.transform({ name: 'Al', age: '-5' })
    } catch (error) {
      expect(error).toBeInstanceOf(BadRequestException)
      const response = (error as BadRequestException).getResponse() as {
        statusCode: number
        error: string
        message: string
        issues: Array<{ path: string; message: string }>
      }
      expect(response).toMatchObject({
        statusCode: 400,
        error: 'Bad Request',
        message: 'Validation failed',
      })
      expect(response.issues.some((i) => i.path === 'name')).toBe(true)
      expect(response.issues.some((i) => i.path === 'age')).toBe(true)
    }
  })
})
