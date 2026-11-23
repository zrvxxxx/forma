import { ConfigService } from '@nestjs/config'
import { PinoLogger } from 'nestjs-pino'
import { createClient } from 'redis'

export const REDIS_CLIENT = 'REDIS_CLIENT'

export const redisProvider = {
  provide: REDIS_CLIENT,
  useFactory: async (configService: ConfigService, logger: PinoLogger) => {
    const client = createClient({ url: configService.getOrThrow('REDIS_URL') })

    await client.connect()
    logger.info('[REDIS_STARTED]')

    return client
  },
  inject: [ConfigService, PinoLogger],
}
