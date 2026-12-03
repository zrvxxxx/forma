import { HttpException, HttpStatus } from '@nestjs/common';
import type { ArgumentsHost } from '@nestjs/common';
import type { HttpAdapterHost } from '@nestjs/core';
import { captureException } from '@sentry/nestjs';
import { describe, expect, it, vi } from 'vitest';

import { AppError } from '#exceptions/app.js';

import { AllExceptionsFilter } from './all-exceptions.js';

vi.mock('@sentry/nestjs', () => ({ captureException: vi.fn() }));

const makeHost = () =>
  ({
    switchToHttp: () => ({ getResponse: () => ({}) }),
  }) as unknown as ArgumentsHost;

const makeFilter = () => {
  const reply = vi.fn();
  const adapterHost = { httpAdapter: { reply } } as unknown as HttpAdapterHost;

  return { filter: new AllExceptionsFilter(adapterHost), reply };
};

describe('AllExceptionsFilter', () => {
  it('maps an AppError to its status, code and message', () => {
    const { filter, reply } = makeFilter();

    filter.catch(new AppError('CODE', 'message', 422), makeHost());

    expect(reply).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({
        statusCode: 422,
        code: 'CODE',
        message: 'message',
      }),
      422,
    );
  });

  it('maps an HttpException to its status and message', () => {
    const { filter, reply } = makeFilter();

    filter.catch(new HttpException('Nope', HttpStatus.BAD_REQUEST), makeHost());

    expect(reply).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ statusCode: 400, message: 'Nope' }),
      400,
    );
  });

  it('joins array messages of an HttpException', () => {
    const { filter, reply } = makeFilter();

    filter.catch(new HttpException({ message: ['a', 'b'] }, 422), makeHost());

    expect(reply).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ message: 'a, b' }),
      422,
    );
  });

  it('maps an unknown error to 500 and reports it to Sentry', () => {
    const { filter, reply } = makeFilter();
    const error = new Error('boom');

    filter.catch(error, makeHost());

    expect(reply).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ statusCode: 500, code: 'INTERNAL_ERROR' }),
      500,
    );
    expect(captureException).toHaveBeenCalledWith(error);
  });
});
