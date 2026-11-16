import { Controller, Get, HttpCode } from '@nestjs/common';

import { ZodQuery } from '#pipes/zod.js';

import { type Get as GetType, GetSchema } from './dto/get.js';
import { TranslationsService } from './translations.service.js';

@Controller('translations')
export class TranslationsController {
  constructor(private readonly service: TranslationsService) {}

  @Get()
  @HttpCode(200)
  async get(@ZodQuery(GetSchema) query: GetType) {
    const exercises = await this.service.get(query.lang);

    return {
      success: true,
      data: exercises,
    };
  }
}
