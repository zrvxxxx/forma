import { Module } from "@nestjs/common";

import { postgresProvider } from "./postgres.provider.js";
import { redisProvider } from "./redis.provider.js";

@Module({
  providers: [postgresProvider, redisProvider],
  exports: [postgresProvider, redisProvider],
})
export class DatabaseModule {}
