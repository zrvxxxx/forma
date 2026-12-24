import { Controller, Get, HttpCode, Param, Query } from '@nestjs/common';

import { Get as GetType } from './dto/get.js';
import { GetInfoParam, GetInfoQuery } from './dto/getInfo.js';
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

  @Get(':slug')
  @HttpCode(200)
  async getInfo(@Param() param: GetInfoParam, @Query() query: GetInfoQuery) {
    const exercises = await this.service.getInfo(query.lang, param.slug);

    return {
      success: true,
      data: exercises,
    };
  }
}
