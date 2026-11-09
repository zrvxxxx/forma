import { Controller, Get, HttpCode, Post, Query, Session, UseGuards } from '@nestjs/common'

import { SessionAuthGuard } from '#guards/session-auth.js'
import { ZodBody } from '#pipes/zod.pipe.js'

import { type CreateWorkout, CreateWorkoutSchema } from './dto/create-workout.js'
import { WorkoutsService } from './workouts.service.js'

@Controller('workouts')
export class WorkoutsController {
  constructor(private readonly service: WorkoutsService) {}

  @HttpCode(200)
  @Get()
  get(@Query() query: any) {
    console.log(query)

    return {
      success: true
    }
  }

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
