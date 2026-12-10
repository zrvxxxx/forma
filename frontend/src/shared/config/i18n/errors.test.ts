import { describe, expect, it } from 'vitest'

import en from './messages/en.json'
import ru from './messages/ru.json'

const ERROR_CODES = [
  'SERVER_ERROR',
  'ABORT_ERROR',
  'NETWORK_ERROR',
  'INVALID_LOGIN_OR_PASSWORD',
  'USER_ALREADY_EXISTS',
  'BAD_REQUEST',
  'UNAUTHORIZED',
  'FORBIDDEN',
  'NOT_FOUND',
  'METHOD_NOT_ALLOWED',
  'REQUEST_TIMEOUT',
  'CONFLICT',
  'PAYLOAD_TOO_LARGE',
  'UNSUPPORTED_MEDIA_TYPE',
  'UNPROCESSABLE_ENTITY',
  'TOO_MANY_REQUESTS',
  'VALIDATION_ERROR',
  'INTERNAL_ERROR',
  'INTERNAL_SERVER_ERROR',
  'BAD_GATEWAY',
  'SERVICE_UNAVAILABLE',
  'GATEWAY_TIMEOUT',
  'HTTP_ERROR',
  'UNKNOWN_ERROR',
]

const messages = { en, ru }

describe('common error translations', () => {
  it.each(ERROR_CODES)('defines %s for both locales', (code) => {
    for (const locale of ['en', 'ru'] as const) {
      const common = messages[locale].common as Record<string, string>

      expect(common[code]).toEqual(expect.any(String))
      expect(common[code]).not.toHaveLength(0)
    }
  })
})
