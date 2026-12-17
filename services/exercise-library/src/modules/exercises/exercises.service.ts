import { Injectable } from '@nestjs/common';

import { ExercisesRepository } from './exercises.repository.js';

@Injectable()
export class ExercisesService {
  constructor(private readonly repository: ExercisesRepository) {}

  async get(lang: 'ru' | 'en') {
    return this.repository.get(lang);
  }
}
