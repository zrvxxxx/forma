import { GatewayTimeoutException } from '@nestjs/common'

export class GatewayServerTimeoutException extends GatewayTimeoutException {
  constructor(message: string) {
    super({
      success: false,
      code: 'GATEWAY_TIMEOUT',
      message,
    })
  }
}
