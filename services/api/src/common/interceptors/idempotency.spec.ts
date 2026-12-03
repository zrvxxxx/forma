import { BadRequestException, ConflictException } from '@nestjs/common'
import type { CallHandler, ExecutionContext } from '@nestjs/common'
import { firstValueFrom, of, throwError } from 'rxjs'
import { describe, expect, it, vi } from 'vitest'

import { IdempotencyInterceptor } from './idempotency.js'

const contextWith = (headers: Record<string, string>) =>
  ({
    switchToHttp: () => ({ getRequest: () => ({ headers }) }),
  }) as unknown as ExecutionContext

const handlerReturning = (value: unknown): CallHandler => ({ handle: () => of(value) })

const makeRedis = () => ({ set: vi.fn(), get: vi.fn(), del: vi.fn() })

const makeInterceptor = (redis: ReturnType<typeof makeRedis>) =>
  new IdempotencyInterceptor(redis as never)

describe('IdempotencyInterceptor', () => {
  it('rejects a request without an Idempotency-Key header', async () => {
    const interceptor = makeInterceptor(makeRedis())

    await expect(interceptor.intercept(contextWith({}), handlerReturning({}))).rejects.toThrow(
      BadRequestException,
    )
  })

  it('runs the handler and stores the response on the first request', async () => {
    const redis = makeRedis()
    redis.set.mockResolvedValue('OK')
    const interceptor = makeInterceptor(redis)
    const response = { success: true }

    const observable = await interceptor.intercept(
      contextWith({ 'idempotency-key': 'key-1' }),
      handlerReturning(response),
    )

    expect(await firstValueFrom(observable)).toEqual(response)
    expect(redis.set).toHaveBeenLastCalledWith('idempotency:key-1', JSON.stringify(response), {
      EX: 86400,
    })
  })

  it('rejects when a request with the same key is in progress', async () => {
    const redis = makeRedis()
    redis.set.mockResolvedValue(null)
    redis.get.mockResolvedValue('IN_PROGRESS')
    const interceptor = makeInterceptor(redis)

    await expect(
      interceptor.intercept(contextWith({ 'idempotency-key': 'key-1' }), handlerReturning({})),
    ).rejects.toThrow(ConflictException)
  })

  it('returns the cached response for a repeated key', async () => {
    const redis = makeRedis()
    redis.set.mockResolvedValue(null)
    redis.get.mockResolvedValue(JSON.stringify({ success: true }))
    const interceptor = makeInterceptor(redis)

    const observable = await interceptor.intercept(
      contextWith({ 'idempotency-key': 'key-1' }),
      handlerReturning({ success: false }),
    )

    expect(await firstValueFrom(observable)).toEqual({ success: true })
  })

  it('clears the lock and rethrows when the handler fails', async () => {
    const redis = makeRedis()
    redis.set.mockResolvedValue('OK')
    const interceptor = makeInterceptor(redis)
    const handler: CallHandler = { handle: () => throwError(() => new Error('boom')) }

    const observable = await interceptor.intercept(
      contextWith({ 'idempotency-key': 'key-1' }),
      handler,
    )

    await expect(firstValueFrom(observable)).rejects.toThrow('boom')
    expect(redis.del).toHaveBeenCalledWith('idempotency:key-1')
  })
})
