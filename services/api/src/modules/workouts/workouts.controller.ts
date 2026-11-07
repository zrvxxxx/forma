import { Controller, Post } from "@nestjs/common";
import { WorkoutsService } from "./workouts.service.js";

@Controller('workouts')
export class WorkoutsController {
  constructor(private readonly service: WorkoutsService) {}

  @Post()
  async create() {
    await this.service.create()
  }
}
