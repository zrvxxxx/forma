import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';

import { ApiKeyGuard } from './common/guards/api-key.js';
import { CoreModule } from './core/core.module.js';
import { ExercisesModule } from './modules/exercises/exercises.module.js';
import { TranslationsModule } from './modules/translations/translations.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    CoreModule,
    ExercisesModule,
    TranslationsModule,
  ],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ApiKeyGuard,
    },
  ],
})
export class AppModule {}
