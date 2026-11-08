import { Module } from "@nestjs/common";
import { WorkoutsController } from "./workouts.controller.js";
import { WorkoutsService } from "./workouts.service.js";
import { WorkoutsRepository } from "./workouts.repository.js";

@Module({
  controllers: [WorkoutsController],
  providers: [WorkoutsService, WorkoutsRepository]
})
export class WorkoutsModule {}
