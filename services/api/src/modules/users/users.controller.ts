import { Controller, Get, HttpCode, Session, UseGuards } from '@nestjs/common'

import { SessionAuthGuard } from '#guards/session-auth.js';

import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
  constructor(private readonly service: UsersService) {}

  @UseGuards(SessionAuthGuard)
  @HttpCode(200)
  @Get('me')
  async me(@Session() session: Record<string, string>) {
    const userId = session.userId 

    const user = await this.service.getById(userId)

    return {
      success: true,
      data: user
    }
  }
}
