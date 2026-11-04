import { NestFactory } from '@nestjs/core';
import { NestNodeApplication, NodeAdapter } from '@nestjs/platform-node';

import { AppModule } from './app.module.js';
import session from 'express-session';
import { REDIS_CLIENT } from './core/database/redis.provider.js';
import { RedisStore } from 'connect-redis';

async function bootstrap() {
  const app = await NestFactory.create<NestNodeApplication>(
    AppModule,
    new NodeAdapter(),
  );

  app.enableCors()
  app.setGlobalPrefix('api')

  const redisClient = app.get(REDIS_CLIENT)

  app.use(
    session({
      store: new RedisStore({ client: redisClient, prefix: 'sess:' }),
      secret: '',
      resave: false,
      saveUninitialized: false,
      cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 * 24 },
    })
  )

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
