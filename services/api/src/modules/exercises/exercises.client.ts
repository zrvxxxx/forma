import {
  BadGatewayException,
  GatewayTimeoutException,
  HttpException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { ClsService } from 'nestjs-cls'
import { PinoLogger } from 'nestjs-pino'

import { CacheKeys } from '../../core/cache/cache-key.js'
import { CacheService } from '../../core/cache/cache.service.js'

import { ExerciseType } from './exercises.entity.js'

@Injectable()
export class ExercisesClient {
  constructor(
    private readonly config: ConfigService,
    private readonly cache: CacheService,
    private readonly cls: ClsService,
    private readonly logger: PinoLogger,
  ) {}

  private async get(url: string, { lang }: { lang: 'en' | 'ru' }, key: string) {
    try {
      const res = await fetch(url, {
        headers: {
          'x-secret-key': this.config.getOrThrow('EXERCISE_LIBRARY_KEY'),
          'x-request-id': this.cls.getId(),
        },
        signal: AbortSignal.timeout(5000),
      })

      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          this.logger.error(
            { service: 'exercise-library', status: res.status, lang },
            'External service auth failed',
          )
          throw new InternalServerErrorException('Ошибка конфигурации сервиса')
        }

        this.logger.error(
          { service: 'exercise-library', status: res.status, lang },
          'External service request failed',
        )
        throw new BadGatewayException('сервис не отвечает')
      }

      const { data } = await res.json()

      this.cache.set(key, data, 60_000_000)

      return data as ExerciseType[]
    } catch (err) {
      if (err instanceof HttpException) {
        throw err
      }

      if (err instanceof DOMException && err.name === 'TimeoutError') {
        this.logger.error(
          { service: 'exercise-library', timeoutMs: 5000, lang },
          'External service timeout',
        )
        throw new GatewayTimeoutException('Превышено время ожидания сервиса упражнений')
      }

      if (err instanceof TypeError || err instanceof SyntaxError) {
        this.logger.error(
          { err, service: 'exercise-library', lang },
          'External service network or parse error',
        )
        throw new BadGatewayException('Сервис упражнений временно недоступен')
      }

      this.logger.error(
        {
          err,
          operation: 'fetch_exercises',
          lang,
        },
        'Internal error while fetching exercises',
      )
      throw new InternalServerErrorException('Внутренняя ошибка сервера')
    }
  }

  async getExercises(lang: 'en' | 'ru', include?: string) {
    const cachedValue = this.cache.get(CacheKeys.exercises(lang, include))
    if (cachedValue) {
      return cachedValue as ExerciseType[]
    }

    const params = new URLSearchParams({ lang })
    if (include) {
      params.set('include', include)
    }

    const url = `${this.config.getOrThrow('EXERCISE_LIBRARY_URL')}/api/v1/exercises?${params.toString()}`

    return await this.get(url, { lang }, CacheKeys.exercises(lang, include))
  }

  async getExercise(lang: 'en' | 'ru', slug: string) {
    const cachedValue = this.cache.get(CacheKeys.exercise(lang, slug))
    if (cachedValue) {
      return cachedValue as ExerciseType[]
    }

    const params = new URLSearchParams({ lang })

    const url = `${this.config.getOrThrow('EXERCISE_LIBRARY_URL')}/api/v1/exercises/${slug}?${params.toString()}`

    return await this.get(url, { lang }, CacheKeys.exercise(lang, slug))
  }

  async getSlugs(): Promise<Set<string>> {
    const exercises = (await this.getExercises('en')) as { name: string; slug: string }[]

    return new Set(exercises.map((e) => e.slug))
  }
}
