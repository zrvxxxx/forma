import { InternalServerErrorException as InternalServerErrorExceptionE } from '@nestjs/common'

export class InternalServerErrorException extends InternalServerErrorExceptionE {
  constructor(message: string) {
    super({
      success: false,
      code: 'INTERNAL_SERVER_ERROR',
      message,
    })
  }
}
