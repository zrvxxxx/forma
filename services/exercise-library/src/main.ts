import './instrument.js'

import { NestFactory } from '@nestjs/core';
import { NestNodeApplication, NodeAdapter } from '@nestjs/platform-node';

import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create<NestNodeApplication>(
    AppModule,
    new NodeAdapter(),
  );

  app.useSecurityHeaders()
  app.setGlobalPrefix('api/v1');

  app.enableShutdownHooks()

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
