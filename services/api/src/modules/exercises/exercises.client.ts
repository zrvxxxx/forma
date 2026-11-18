import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

import { ExerciseType } from './exercises.entity.js'

@Injectable()
export class ExercisesClient {
  constructor(private readonly config: ConfigService) {}

  async get(lang: 'en' | 'ru') {
    const res = await fetch(
      `${this.config.getOrThrow('EXERCISE_LIBRARY_URL')}/api/v1/translations?lang=${lang}`,
    )
    if (!res.ok) {
      throw new Error()
    }

    const { data } = await res.json()

    return data as (ExerciseType & { name: string })[]
  }

  async getSlugs(): Promise<Set<string>> {
    const exercises = await this.get('en')
    return new Set(exercises.map((e) => e.slug))
  }
}
