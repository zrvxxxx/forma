import { Module } from '@nestjs/common'

import { DatabaseShutdown } from './database.shutdown.js'
import { POSTGRES_POOL, postgresProvider } from './postgres.provider.js'
import { REDIS_CLIENT, redisProvider } from './redis.provider.js'

@Module({
  providers: [postgresProvider, redisProvider, DatabaseShutdown],
  exports: [POSTGRES_POOL, REDIS_CLIENT],
})
export class DatabaseModule {}
