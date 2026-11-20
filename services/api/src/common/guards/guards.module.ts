import { Global, Module } from "@nestjs/common";

import { SessionAuthGuard } from "./session-auth.js";

@Global()
@Module({
  providers: [SessionAuthGuard],
  exports: [SessionAuthGuard]
})
export class GuardsModule {}
