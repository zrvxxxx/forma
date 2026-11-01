import { Controller, Get, Inject } from "@nestjs/common";
import { POSTGRES_POOL } from "../../core/database/postgres.provider.js";
import { Pool } from "pg";

@Controller('users')
export class UsersController {
  constructor(@Inject(POSTGRES_POOL) private readonly db: Pool) {}

  @Get()
  async newUser() {
    await this.db.query('INSERT INTO users (name) VALUES ($1)', ['oleg'])
  }
}
