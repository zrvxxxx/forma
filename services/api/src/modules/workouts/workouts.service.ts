import { Injectable } from '@nestjs/common'

import { type CreateWorkout } from './dto/create-workout.js'
import { GetWorkouts } from './dto/get-workouts.js'
import { WorkoutsRepository } from './workouts.repository.js'

@Injectable()
export class WorkoutsService {
  constructor(private readonly repository: WorkoutsRepository) {}

  async get(userId: string, data: GetWorkouts) {
    const workouts = await this.repository.get(userId, data)
    if (!workouts) {
      throw new Error()
    }

    const lastWorkout = workouts[workouts.length - 1]

    return workouts
  }

  async create(userId: string, data: CreateWorkout) {
    return await this.repository.create(userId, data)
  }
}
