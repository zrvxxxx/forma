import { Module } from '@nestjs/common'

import { WorkoutsController } from './workouts.controller.js'
import { WorkoutsRepository } from './workouts.repository.js'
import { WorkoutsService } from './workouts.service.js'

@Module({
  controllers: [WorkoutsController],
  providers: [WorkoutsService, WorkoutsRepository],
})
export class WorkoutsModule {}
