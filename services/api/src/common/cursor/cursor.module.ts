import { Global, Module } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

import { Cursor } from './cursor.service.js'

@Global()
@Module({
  providers: [Cursor, ConfigService],
})
export class CursorModule {}
