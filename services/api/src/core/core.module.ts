import { Module, Global } from '@nestjs/common';
import { postgresProvider } from './database/postgres.provider.js';
import { redisProvider } from './database/redis.provider.js';

@Global()
@Module({
  providers: [
    postgresProvider,
    redisProvider
  ],
  exports: [
    postgresProvider,
    redisProvider,
  ],
})
export class CoreModule {}

