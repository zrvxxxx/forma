import { Global, Module } from '@nestjs/common'

import { Cursor } from './cursor.service.js'

@Global()
@Module({
  providers: [Cursor],
  exports: [Cursor],
})
export class CursorModule {}
