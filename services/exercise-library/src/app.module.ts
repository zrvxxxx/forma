import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'

import { CoreModule } from './core/core.module.js'
import { ExercisesModule } from './exercises/exercises.module.js'

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    CoreModule,
    ExercisesModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
