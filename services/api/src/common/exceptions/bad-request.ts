import { BadRequestException } from "@nestjs/common";

export class BadRequestExeption extends BadRequestException {
  constructor(message: string) {
    super({
      success: false,
      code: 'BAD_REQUEST',
      message,
    })
  }
}
