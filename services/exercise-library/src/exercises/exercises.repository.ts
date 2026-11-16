import { Inject, Injectable } from "@nestjs/common";
import { Pool } from "pg";

import { POSTGRES_POOL } from "../core/database/postgres.provider.js";

import { Exercise } from "./exercises.entity.js";

@Injectable()
export class ExercisesRepository {
  constructor(@Inject(POSTGRES_POOL) private readonly db: Pool) {}

  async get() {
    const { rows } = await this.db.query('SELECT slug FROM exercise_types')
    return rows as Exercise[]
  }
}
