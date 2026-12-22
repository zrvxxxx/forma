import { Controller, Get, Header, HttpCode, Param, Query } from '@nestjs/common'

import { GetParam, GetQuery } from './dto/get-exercise.js'
import { Get as GetType } from './dto/get.js'
import { ExercisesClient } from './exercises.client.js'

@Controller('exercises')
export class ExercisesController {
  constructor(private readonly client: ExercisesClient) {}

  @Get()
  @Header('Cache-Control', 'public, max-age=3600')
  @HttpCode(200)
  async getWithGroups(@Query() query: GetType) {
    const exercises = await this.client.getExercises(query.lang, query.include)

    return {
      success: true,
      data: exercises,
    }
  }

  @Get(':slug')
  @Header('Cache-Control', 'public, max-age=3600')
  @HttpCode(200)
  async getExercise(@Param() param: GetParam, @Query() query: GetQuery) {
    const exercise = await this.client.getExercise(query.lang, param.slug)

    return {
      success: true,
      data: exercise,
    }
  }
}
