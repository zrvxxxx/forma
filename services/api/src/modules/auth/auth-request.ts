import { Request } from 'express'

export interface AuthRequest extends Request {
  session: Request['session'] & { userId?: string }
  csrfToken: (overwrite?: boolean) => string
}
