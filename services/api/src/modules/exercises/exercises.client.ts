import {
  BadGatewayException,
  GatewayTimeoutException,
  HttpException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { ClsService } from 'nestjs-cls'

import { CacheKeys } from '../../core/cache/cache-key.js'
import { CacheService } from '../../core/cache/cache.service.js'

import { ExerciseType } from './exercises.entity.js'

@Injectable()
export class ExercisesClient {
  constructor(
    private readonly config: ConfigService,
    private readonly cache: CacheService,
    private readonly cls: ClsService
  ) {}

  async get(lang: 'en' | 'ru') {
    const cachedValue = this.cache.get(CacheKeys.translations(lang))
    if (cachedValue) {
      return cachedValue as (ExerciseType & { name: string })[]
    }

    const url = `${this.config.getOrThrow('EXERCISE_LIBRARY_URL')}/api/v1/translations?lang=${lang}`

    try {
      console.log(this.cls.getId())
      const res = await fetch(url, {
        headers: { 
          'x-secret-key': this.config.getOrThrow('EXERCISE_LIBRARY_KEY'),
          'x-request-id': this.cls.getId(),
        },
        signal: AbortSignal.timeout(5000),
      })
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          throw new InternalServerErrorException('Ошибка конфигурации сервиса')
        }

        throw new BadGatewayException('сервис не отвечает')
      }

      const { data } = await res.json()

      this.cache.set(CacheKeys.translations(lang), data, 60_000_000)

      return data as (ExerciseType & { name: string })[]
    } catch (err) {
      if (err instanceof HttpException) {
        throw err
      }

      if (err instanceof DOMException && err.name === 'TimeoutError') {
        throw new GatewayTimeoutException('Превышено время ожидания сервиса упражнений')
      }

      if (err instanceof TypeError || err instanceof SyntaxError) {
        throw new BadGatewayException('Сервис упражнений временно недоступен')
      }

      throw new InternalServerErrorException('Внутренняя ошибка сервера')
    }
  }

  async getSlugs(): Promise<Set<string>> {
    const exercises = (await this.get('en')) as { name: string; slug: string }[]

    return new Set(exercises.map((e) => e.slug))
  }
}
