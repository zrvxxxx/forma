import { Module } from "@nestjs/common";

import { ExercisesClient } from "./exercises.client.js";
import { ExercisesController } from "./exercises.controller.js";

@Module({
  controllers: [ExercisesController], 
  providers: [ExercisesClient]
})
export class ExercisesModule {}
