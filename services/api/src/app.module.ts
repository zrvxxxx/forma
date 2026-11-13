import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'

import { CursorModule } from '#cursor/cursor.module.js'

import { CoreModule } from './core/core.module.js'
import { AuthModule } from './modules/auth/auth.module.js'
import { UsersModule } from './modules/users/users.module.js'
import { WorkoutsModule } from './modules/workouts/workouts.module.js'

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    CoreModule,
    CursorModule,
    AuthModule,
    UsersModule,
    WorkoutsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
