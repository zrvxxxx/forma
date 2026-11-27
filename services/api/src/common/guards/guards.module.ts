import { Module } from '@nestjs/common'

import { SessionAuthGuard } from './session-auth.js'

@Module({
  providers: [SessionAuthGuard],
  exports: [SessionAuthGuard],
})
export class GuardsModule {}
