import { Controller, HttpCode, Post } from "@nestjs/common";
import { WorkoutsService } from "./workouts.service.js";
import { ZodBody } from "#pipes/zod.pipe.js";
import { type CreateWorkout, CreateWorkoutSchema } from "./dto/create-workout.js";

@Controller('workouts')
export class WorkoutsController {
  constructor(private readonly service: WorkoutsService) {}

  @HttpCode(201)
  @Post()
  async create(@ZodBody(CreateWorkoutSchema) dto: CreateWorkout) {
    await this.service.create(dto)

    return {
      success: true
    }
  }
}
