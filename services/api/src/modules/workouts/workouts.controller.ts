import { Controller, HttpCode, Post, Session, UseGuards } from '@nestjs/common'

import { SessionAuthGuard } from '#guards/session-auth.js'
import { ZodBody } from '#pipes/zod.pipe.js'

import { type CreateWorkout, CreateWorkoutSchema } from './dto/create-workout.js'
import { WorkoutsService } from './workouts.service.js'

@Controller('workouts')
export class WorkoutsController {
  constructor(private readonly service: WorkoutsService) {}

  @UseGuards(SessionAuthGuard)
  @HttpCode(201)
  @Post()
  async create(
    @ZodBody(CreateWorkoutSchema) dto: CreateWorkout,
    @Session() session: Record<string, any>,
  ) {
    await this.service.create(session.userId as string, dto)

    return {
      success: true,
    }
  }
}
