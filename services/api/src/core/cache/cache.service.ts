import { Injectable } from '@nestjs/common'

@Injectable()
export class CacheService {
  private cache = new Map<string, { data: any; expiresAt: number }>()

  get<T>(key: string): T | undefined {
    const entry = this.cache.get(key)
    if (!entry) {
      return undefined
    }
    if (entry.expiresAt < Date.now()) {
      this.cache.delete(key)
      return undefined
    }
    return entry.data as T
  }

  set(key: string, data: any, ttlMs = 60_000) {
    this.cache.set(key, { data, expiresAt: Date.now() + ttlMs })
  }

  del(key: string) {
    this.cache.delete(key)
  }
}
