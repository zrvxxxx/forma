import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  Session,
  UseGuards,
} from '@nestjs/common'

import { Idempotent } from '#decorators/idempotent.js'
import { SessionAuthGuard } from '#guards/session-auth.js'

import { CreateWorkout } from './dto/create-workout.js'
import { GetExercises } from './dto/get-exercises.js'
import { GetWorkouts } from './dto/get-workouts.js'
import { WorkoutsService } from './workouts.service.js'

@Controller('workouts')
export class WorkoutsController {
  constructor(private readonly service: WorkoutsService) {}

  @UseGuards(SessionAuthGuard)
  @HttpCode(200)
  @Get()
  async findAllMy(@Query() query: GetWorkouts, @Session() session: Record<string, string>) {
    const userId = session.userId

    const workouts = await this.service.getAll(userId, query)

    return {
      success: true,
      data: workouts,
    }
  }

  @UseGuards(SessionAuthGuard)
  @HttpCode(200)
  @Get('dates')
  async getMyDates(@Session() session: Record<string, string>) {
    const userId = session.userId

    const dates = await this.service.getDates(userId)

    return {
      success: true,
      data: dates,
    }
  }

  @UseGuards(SessionAuthGuard)
  @HttpCode(200)
  @Get('exercises/:slug')
  async getExercises(@Param() param: GetExercises, @Session() session: Record<string, string>) {
    const userId = session.userId

    const exercises = await this.service.getExercises(userId, param.slug)

    return {
      success: true,
      data: exercises,
    }
  }

  @UseGuards(SessionAuthGuard)
  @HttpCode(200)
  @Get(':id')
  async get(
    @Param('id', ParseUUIDPipe) id: string,
    @Query() query: GetWorkouts,
    @Session() session: Record<string, string>,
  ) {
    const userId = session.userId

    const workout = await this.service.get(userId, id, query.lang)

    return {
      success: true,
      data: workout,
    }
  }

  @Idempotent()
  @UseGuards(SessionAuthGuard)
  @HttpCode(201)
  @Post()
  async create(@Body() dto: CreateWorkout, @Session() session: Record<string, any>) {
    await this.service.create(session.userId as string, dto)

    return {
      success: true,
    }
  }

  @UseGuards(SessionAuthGuard)
  @HttpCode(204)
  @Delete(':id')
  async delete(@Param('id', ParseUUIDPipe) id: string, @Session() session: Record<string, string>) {
    const userId = session.userId

    await this.service.delete(userId, id)

    return {
      success: true,
    }
  }
}
