import { describe, expect, it } from 'vitest';

import { AppError } from './app.js';

describe('AppError', () => {
  it('stores the code, message and status', () => {
    const error = new AppError('CODE', 'message', 422);

    expect(error).toBeInstanceOf(Error);
    expect(error.code).toBe('CODE');
    expect(error.message).toBe('message');
    expect(error.status).toBe(422);
  });

  it('defaults the status to 400', () => {
    expect(new AppError('CODE', 'message').status).toBe(400);
  });
});
