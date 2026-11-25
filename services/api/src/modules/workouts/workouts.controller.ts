import { Controller, Get, HttpCode, Post, Session, UseGuards } from '@nestjs/common'

import { Idempotent } from '#decorators/idempotent.js'
import { SessionAuthGuard } from '#guards/session-auth.js'
import { ZodBody, ZodQuery } from '#pipes/zod.js'

import { type CreateWorkout, CreateWorkoutSchema } from './dto/create-workout.js'
import { type GetWorkouts, GetWorkoutsSchema } from './dto/get-workouts.js'
import { WorkoutsService } from './workouts.service.js'

@Controller('workouts')
export class WorkoutsController {
  constructor(private readonly service: WorkoutsService) {}

  @UseGuards(SessionAuthGuard)
  @HttpCode(200)
  @Get()
  async get(
    @ZodQuery(GetWorkoutsSchema) query: GetWorkouts,
    @Session() session: Record<string, string>,
  ) {
    const userId = session.userId

    const workouts = await this.service.get(userId, query)

    return {
      success: true,
      data: workouts,
    }
  }

  @Idempotent()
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
