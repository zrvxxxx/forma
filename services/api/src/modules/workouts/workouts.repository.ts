import { Inject, Injectable } from "@nestjs/common";
import { POSTGRES_POOL } from "../../core/database/postgres.provider.js";
import { Pool } from "pg";

@Injectable()
export class WorkoutsRepository {
  constructor(@Inject(POSTGRES_POOL) db: Pool) {}

  async create() {
    console.log('repository')
  }
}
