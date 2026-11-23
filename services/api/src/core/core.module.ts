import { Module, Global } from '@nestjs/common'

import { DatabaseModule } from '#database/database.module.js'

import { CacheModule } from './cache/cache.module.js'

@Global()
@Module({
  providers: [CacheModule, DatabaseModule],
  exports: [CacheModule, DatabaseModule],
})
export class CoreModule {}
