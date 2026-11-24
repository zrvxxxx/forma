import { createParamDecorator, ExecutionContext } from '@nestjs/common';

import { AuthRequest } from '../../modules/auth/auth-request.js';

export const CsrfToken = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): string => {
    const req = ctx.switchToHttp().getRequest<AuthRequest>();
    return req.csrfToken();
  },
);

