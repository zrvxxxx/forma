import { HttpException, HttpStatus } from '@nestjs/common'
import type { ArgumentsHost } from '@nestjs/common'
import type { HttpAdapterHost } from '@nestjs/core'
import { captureException } from '@sentry/nestjs'
import type { PinoLogger } from 'nestjs-pino'
import { ZodValidationException } from 'nestjs-zod'
import { describe, expect, it, vi } from 'vitest'
import { ZodError } from 'zod'

import { AppError } from '#exceptions/app.js'

import { AllExceptionsFilter } from './all-exceptions.js'

vi.mock('@sentry/nestjs', () => ({ captureException: vi.fn() }))

const makeHost = () =>
  ({ switchToHttp: () => ({ getResponse: () => ({}) }) }) as unknown as ArgumentsHost

const makeFilter = () => {
  const reply = vi.fn()
  const error = vi.fn()
  const logger = { error } as unknown as PinoLogger
  const adapterHost = { httpAdapter: { reply } } as unknown as HttpAdapterHost

  return { filter: new AllExceptionsFilter(adapterHost, logger), reply, error }
}

describe('AllExceptionsFilter', () => {
  it('maps an AppError to its status, code and message', () => {
    const { filter, reply } = makeFilter()

    filter.catch(new AppError('CODE', 'message', 422), makeHost())

    expect(reply).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ statusCode: 422, code: 'CODE', message: 'message' }),
      422,
    )
  })

  it('maps an HttpException to its status and message', () => {
    const { filter, reply } = makeFilter()

    filter.catch(new HttpException('Nope', HttpStatus.BAD_REQUEST), makeHost())

    expect(reply).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ statusCode: 400, message: 'Nope' }),
      400,
    )
  })

  it('joins an array message from an HttpException', () => {
    const { filter, reply } = makeFilter()

    filter.catch(new HttpException({ message: ['first', 'second'] }, 400), makeHost())

    expect(reply).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ statusCode: 400, message: 'first, second' }),
      400,
    )
  })

  it('maps a ZodValidationException to validation issues', () => {
    const { filter, reply } = makeFilter()
    const error = new ZodValidationException(
      new ZodError([
        {
          code: 'too_small',
          origin: 'string',
          minimum: 1,
          inclusive: true,
          path: ['name'],
          message: 'Too small',
        },
      ]),
    )

    filter.catch(error, makeHost())

    expect(reply).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({
        statusCode: 400,
        code: 'VALIDATION_ERROR',
        issues: [{ path: 'name', message: 'Too small' }],
      }),
      400,
    )
  })

  it('maps an unknown error to 500, logs it and reports to Sentry', () => {
    const { filter, reply, error: loggerError } = makeFilter()
    const error = new Error('boom')

    filter.catch(error, makeHost())

    expect(reply).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ statusCode: 500, code: 'INTERNAL_ERROR' }),
      500,
    )
    expect(loggerError).toHaveBeenCalled()
    expect(captureException).toHaveBeenCalledWith(error)
  })
})
