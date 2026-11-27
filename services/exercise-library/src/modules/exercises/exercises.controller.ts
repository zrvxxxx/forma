import { Controller, Get, HttpCode } from '@nestjs/common';

import { ExercisesService } from './exercises.service.js';

@Controller('exercises')
export class ExercisesController {
  constructor(private readonly service: ExercisesService) {}

  @Get()
  @HttpCode(200)
  async get() {
    const exercises = await this.service.get();

    return {
      success: true,
      data: exercises,
    };
  }
}
