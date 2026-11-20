import { Controller, Get, Header, HttpCode } from '@nestjs/common'

import { ZodQuery } from '#pipes/zod.js'

import { type Get as GetType, GetSchema } from './dto/get.js'
import { ExercisesClient } from './exercises.client.js'

@Controller('exercises')
export class ExercisesController {
  constructor(private readonly client: ExercisesClient) {}

  @Get()
  @Header('Cache-Control', 'public, max-age=3600')
  @HttpCode(200)
  async get(@ZodQuery(GetSchema) query: GetType) {
    const exercises = await this.client.get(query.lang)

    return {
      success: true,
      data: exercises,
    }
  }
}
