import { Inject, Injectable } from "@nestjs/common";
import { POSTGRES_POOL } from "../../core/database/postgres.provider.js";
import { Pool } from "pg";
import { type CreateWorkout } from "./dto/create-workout.js";

@Injectable()
export class WorkoutsRepository {
  constructor(@Inject(POSTGRES_POOL) db: Pool) {}

  async create(data: CreateWorkout) {
    console.log(data)
  }
}
