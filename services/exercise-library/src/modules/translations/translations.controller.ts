import { Controller, Get, HttpCode, Query } from '@nestjs/common';

import { Get as GetType } from './dto/get.js';
import { TranslationsService } from './translations.service.js';

@Controller('translations')
export class TranslationsController {
  constructor(private readonly service: TranslationsService) {}

  @Get()
  @HttpCode(200)
  async get(@Query() query: GetType) {
    const exercises = await this.service.get(query.lang);

    return {
      success: true,
      data: exercises,
    };
  }
}
