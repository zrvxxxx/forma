import { BadGatewayException } from '@nestjs/common'

export class BadServiceGetawayExeption extends BadGatewayException {
  constructor(message: string) {
    super({
      success: false,
      code: 'BAD_GETAWAY',
      message,
    })
  }
}
