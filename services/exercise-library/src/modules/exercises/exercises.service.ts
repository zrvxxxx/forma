import { Injectable } from '@nestjs/common';

import { ExercisesRepository } from './exercises.repository.js';

@Injectable()
export class ExercisesService {
  constructor(private readonly repository: ExercisesRepository) {}

  async get(lang: 'ru' | 'en', include: string | undefined) {
    if (include === 'groups') {
      return this.repository.getWithGroups(lang)
    }

    return this.repository.get(lang);
  }

  async getInfo(lang: 'ru' | 'en', slug: string) {
    return this.repository.getInfo(lang, slug)
  }
}
