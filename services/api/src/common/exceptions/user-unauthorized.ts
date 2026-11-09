import { UnauthorizedException } from "@nestjs/common";

export class UserUnauthorizedException extends UnauthorizedException {
  constructor(message = 'неверный логин или пароль') {
    super({
      success: false,
      code: 'USER_UNAUTHORIZED',
      message,
    })
  }
}
