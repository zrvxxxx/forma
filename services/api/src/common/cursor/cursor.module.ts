import { Module } from '@nestjs/common'

import { Cursor } from './cursor.service.js'

@Module({
  providers: [Cursor],
  exports: [Cursor],
})
export class CursorModule {}
