import { Global, Module } from '@nestjs/common';

import { DatabaseModule } from '#database/database.module.js';

@Global()
@Module({
  providers: [DatabaseModule],
  exports: [DatabaseModule],
})
export class CoreModule {}
