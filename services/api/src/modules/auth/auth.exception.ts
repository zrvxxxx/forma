import { ConflictException } from '@nestjs/common'

export class UserAlreadyExistsException extends ConflictException {
  constructor(message: string) {
    super({
      success: false,
      code: 'USER_ALREADY_EXISTS',
      message,
    })
  }
}
