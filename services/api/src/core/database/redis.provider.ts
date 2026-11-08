import { ConfigService } from '@nestjs/config'
import { createClient } from 'redis'

export const REDIS_CLIENT = 'REDIS_CLIENT'

export const redisProvider = {
  provide: REDIS_CLIENT,
  useFactory: async (configService: ConfigService) => {
    const client = createClient({ url: configService.getOrThrow('REDIS_URL') })

    await client.connect()
    console.log('[REDIS_STARTED]')

    return client
  },
  inject: [ConfigService],
}
