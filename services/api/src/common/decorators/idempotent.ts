import { applyDecorators, UseInterceptors } from '@nestjs/common';

import { IdempotencyInterceptor } from '../interceptors/idempotency.js';

export function Idempotent() {
  return applyDecorators(
    UseInterceptors(IdempotencyInterceptor),
  );
}

