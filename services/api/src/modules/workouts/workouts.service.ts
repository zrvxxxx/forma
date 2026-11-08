import { Injectable } from "@nestjs/common";
import { WorkoutsRepository } from "./workouts.repository.js";
import { type CreateWorkout } from "./dto/create-workout.js";

@Injectable()
export class WorkoutsService {
  constructor(private readonly repository: WorkoutsRepository) {}

  async create(data: CreateWorkout) {
    return await this.repository.create(data)
  }
}
