import { Module, Global } from '@nestjs/common'

import { DatabaseModule } from '#database/database.module.js'

import { CacheModule } from './cache/cache.module.js'

@Global()
@Module({
  imports: [CacheModule, DatabaseModule],
  exports: [CacheModule, DatabaseModule],
})
export class CoreModule {}
