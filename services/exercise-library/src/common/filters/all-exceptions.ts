import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import * as Sentry from '@sentry/nestjs';

import { AppError } from '#exceptions/app.js';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: unknown, host: ArgumentsHost) {
    const { httpAdapter } = this.httpAdapterHost;
    const ctx = host.switchToHttp();

    let status: number = HttpStatus.INTERNAL_SERVER_ERROR;
    let body: Record<string, unknown> = {
      code: 'INTERNAL_ERROR',
      message: 'Internal server error',
    };

    if (exception instanceof AppError) {
      status = exception.status;
      body = {
        code: exception.code,
        message: exception.message,
      };
    } else if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res = exception.getResponse();
      const raw = typeof res === 'string' ? res : (res as any).message;

      body = {
        code: HttpStatus[status] ?? 'HTTP_ERROR',
        message: Array.isArray(raw) ? raw.join(', ') : raw,
      };
    }

    if (status >= 500) {
      Sentry.captureException(exception);
    }

    httpAdapter.reply(
      ctx.getResponse(),
      { statusCode: status, ...body, timestamp: new Date().toISOString() },
      status,
    );
  }
}
