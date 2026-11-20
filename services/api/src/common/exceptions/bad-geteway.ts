import { BadGatewayException } from '@nestjs/common'

export class BadServerGetawayException extends BadGatewayException {
  constructor(message: string) {
    super({
      success: false,
      code: 'BAD_GETAWAY',
      message,
    })
  }
}
