import { Controller, Get, HttpCode, Query, Session, UseGuards } from "@nestjs/common";

import { SessionAuthGuard } from "#guards/session-auth.js";

import { GetMyExercises } from "./dto/get-my-exercises.js";
import { UsersService } from "./users.service.js";

@Controller('users')
export class UsersController {
  constructor(private readonly service: UsersService) {}

  @UseGuards(SessionAuthGuard)
  @HttpCode(200)
  @Get('me/exercises')
  async getMyExercises(@Query() query: GetMyExercises, @Session() session: Record<string, string>) {
    const userId = session.userId

    const exercises = await this.service.getExercises(userId, query.lang)

    return {
      success: true,
      data: exercises
    }
  }
}
