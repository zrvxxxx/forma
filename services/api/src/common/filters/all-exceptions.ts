import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common'
import { HttpAdapterHost } from '@nestjs/core'
import * as Sentry from '@sentry/nestjs'
import { PinoLogger } from 'nestjs-pino'
import { ZodValidationException } from 'nestjs-zod'

import { AppError } from '#exceptions/app.js'

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  constructor(
    private readonly httpAdapterHost: HttpAdapterHost,
    private readonly logger: PinoLogger,
  ) {}

  catch(exception: unknown, host: ArgumentsHost) {
    const { httpAdapter } = this.httpAdapterHost
    const ctx = host.switchToHttp()

    let status: number = HttpStatus.INTERNAL_SERVER_ERROR
    let body: Record<string, unknown> = {
      code: 'INTERNAL_ERROR',
      message: 'Internal server error',
    }

    if (exception instanceof AppError) {
      status = exception.status
      body = {
        code: exception.code,
        message: exception.message,
      }
    } else if (exception instanceof ZodValidationException) {
      status = HttpStatus.BAD_REQUEST
      const zodError = exception.getZodError() as {
        issues: { path: PropertyKey[]; message: string }[]
      }

      body = {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        issues: zodError.issues.map((i) => ({
          path: i.path.join('.'),
          message: i.message,
        })),
      }
    } else if (exception instanceof HttpException) {
      status = exception.getStatus()
      const res = exception.getResponse()
      const raw = typeof res === 'string' ? res : (res as any).message

      body = {
        code: HttpStatus[status] ?? 'HTTP_ERROR',
        message: Array.isArray(raw) ? raw.join(', ') : raw,
      }
    }

    if (status >= 500) {
      this.logger.error({ err: exception }, 'Exception')
      Sentry.captureException(exception)
    }

    httpAdapter.reply(
      ctx.getResponse(),
      { statusCode: status, ...body, timestamp: new Date().toISOString() },
      status,
    )
  }
}
