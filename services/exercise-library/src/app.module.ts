import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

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
  providers: [],
})
export class AppModule {}
