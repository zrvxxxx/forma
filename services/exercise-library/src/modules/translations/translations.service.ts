import { Injectable } from '@nestjs/common';

import { TranslationsRepository } from './translations.repository.js';

@Injectable()
export class TranslationsService {
  constructor(private readonly repository: TranslationsRepository) {}

  async get(lang: string) {
    return await this.repository.get(lang);
  }
}
