import { Controller, HttpCode, Post, Session, UseGuards } from '@nestjs/common'
import { WorkoutsService } from './workouts.service.js'
import { ZodBody } from '#pipes/zod.pipe.js'
import { type CreateWorkout, CreateWorkoutSchema } from './dto/create-workout.js'
import { SessionAuthGuard } from '../../common/guards/session-auth.js'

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
    await this.service.create(session.userId, dto)

    return {
      success: true,
    }
  }
}
