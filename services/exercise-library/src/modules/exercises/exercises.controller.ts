import { Controller, Get, HttpCode, Query } from '@nestjs/common';

import { Get as GetType } from './dto/get.js';
import { ExercisesService } from './exercises.service.js';

@Controller('exercises')
export class ExercisesController {
  constructor(private readonly service: ExercisesService) {}

  @Get()
  @HttpCode(200)
  async get(@Query() query: GetType) {
    const exercises = await this.service.get(query.lang, query.include);

    return {
      success: true,
      data: exercises,
    };
  }
}
