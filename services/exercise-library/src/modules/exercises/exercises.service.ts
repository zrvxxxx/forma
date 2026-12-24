import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { ExercisesRepository } from './exercises.repository.js';

@Injectable()
export class ExercisesService {
  constructor(
    private readonly repository: ExercisesRepository,
    private readonly config: ConfigService,
  ) {}

  async get(lang: 'ru' | 'en', include: string | undefined) {
    if (include === 'groups') {
      return this.repository.getWithGroups(lang);
    }

    return this.repository.get(lang);
  }

  async getInfo(lang: 'ru' | 'en', slug: string) {
    const isSlugExists = await this.repository.existsBySlug(slug);
    if (!isSlugExists) {
      throw new NotFoundException('такого упржанения несуществует');
    }

    const exercise = await this.repository.getInfo(lang, slug);

    const base = this.config.getOrThrow<string>('MEDIA_URL');
    const toUrl = (key: string | null) => (key ? `${base}/${key}` : null);

    return {
      ...exercise,
      videoUrl: toUrl(exercise.media),
    };
  }
}
