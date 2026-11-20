import { HttpException, Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

import { BadServiceGetawayExeption } from '#exceptions/bad-geteway.js'

import { ExerciseType } from './exercises.entity.js'

@Injectable()
export class ExercisesClient {
  constructor(private readonly config: ConfigService) {}

  async get(lang: 'en' | 'ru') {
    const url = `${this.config.getOrThrow('EXERCISE_LIBRARY_URL')}/api/v1/translations?lang=${lang}`

    try {
      const res = await fetch(url, {
        headers: { 'x-secret-key': this.config.getOrThrow('EXERCISE_LIBRARY_KEY') },
        signal: AbortSignal.timeout(5000)
      })
      if (!res.ok) {
        throw new BadServiceGetawayExeption('сервис не отвечает')
      } 

      const { data } = await res.json()

      return data as (ExerciseType & { name: string })[]
    } catch (error) {
      if (error instanceof HttpException) {
        throw error
      }
    }
  }

  async getSlugs(): Promise<Set<string>> {
    const exercises = await this.get('en') as { name: string, slug: string }[]

    return new Set(exercises.map((e) => e.slug))
  }
}
