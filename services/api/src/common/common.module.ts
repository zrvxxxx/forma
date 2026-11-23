import { Global, Module } from "@nestjs/common";

import { CursorModule } from "#cursor/cursor.module.js";
import { GuardsModule } from "#guards/guards.module.js";

@Global()
@Module({
  imports: [CursorModule, GuardsModule],
  exports: [CursorModule, GuardsModule]
})
export class CommonModule {}
