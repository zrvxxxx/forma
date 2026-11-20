import { UnauthorizedException } from '@nestjs/common'

export class InvalidKeyException extends UnauthorizedException {
  constructor(message = 'неверный ключ') {
    super({
      success: false,
      code: 'INVALID_KEY',
      message,
    })
  }
}
