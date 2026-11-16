import { Controller, Get, HttpCode } from "@nestjs/common";

import { ExercisesClient } from "./exercises.client.js";

@Controller('exercises')
export class ExercisesController {
  constructor(private readonly client: ExercisesClient) {}

  @Get()
  @HttpCode(200)
  async get() {
    const exercises = await this.client.get()

    return {
      success: true,
      data: exercises
    }
  }
}
