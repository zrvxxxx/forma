import { Module } from '@nestjs/common';

import { DatabaseShutdown } from './database.shutdown.js';
import { POSTGRES_POOL, postgresProvider } from './postgres.provider.js';

@Module({
  providers: [postgresProvider, DatabaseShutdown],
  exports: [POSTGRES_POOL],
})
export class DatabaseModule {}
