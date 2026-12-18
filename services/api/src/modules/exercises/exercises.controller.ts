import { Controller, Get, Header, HttpCode, Query } from '@nestjs/common'

import { Get as GetType } from './dto/get.js'
import { ExercisesClient } from './exercises.client.js'

@Controller('exercises')
export class ExercisesController {
  constructor(private readonly client: ExercisesClient) {}

  @Get()
  @Header('Cache-Control', 'public, max-age=3600')
  @HttpCode(200)
  async getWithGroups(@Query() query: GetType) {
    const exercises = await this.client.get(query.lang, query.include)

    return {
      success: true,
      data: exercises,
    }
  }
}
