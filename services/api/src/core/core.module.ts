import { Module, Global } from '@nestjs/common';
import { postgresProvider } from './database/postgres.provider.js';

@Global()
@Module({
  providers: [
    postgresProvider
  ],
  exports: [
    postgresProvider
  ],
})
export class CoreModule {}

