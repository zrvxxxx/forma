import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'

import { CursorModule } from '#cursor/cursor.module.js'

import { validateEnv } from './config/env.js'
import { CoreModule } from './core/core.module.js'
import { AuthModule } from './modules/auth/auth.module.js'
import { ExercisesModule } from './modules/exercises/exercises.module.js'
import { UsersModule } from './modules/users/users.module.js'
import { WorkoutsModule } from './modules/workouts/workouts.module.js'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv,
      cache: true,
    }),
    CoreModule,
    CursorModule,
    AuthModule,
    UsersModule,
    WorkoutsModule,
    ExercisesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
