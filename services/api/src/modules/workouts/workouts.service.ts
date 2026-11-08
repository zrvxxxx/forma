import { Injectable } from '@nestjs/common'
import { WorkoutsRepository } from './workouts.repository.js'
import { type CreateWorkout } from './dto/create-workout.js'

@Injectable()
export class WorkoutsService {
  constructor(private readonly repository: WorkoutsRepository) {}

  async create(userId: string, data: CreateWorkout) {
    return await this.repository.create(userId, data)
  }
}
