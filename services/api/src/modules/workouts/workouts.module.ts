import { Module } from '@nestjs/common'

import { WorkoutsController } from './workouts.controller.js'
import { WorkoutsRepository } from './workouts.repository.js'
import { WorkoutsService } from './workouts.service.js'
import { ExercisesClient } from '../exercises/exercises.client.js'

@Module({
  imports: [ExercisesClient],
  controllers: [WorkoutsController],
  providers: [WorkoutsService, WorkoutsRepository],
})
export class WorkoutsModule {}
