import { Inject, Injectable } from "@nestjs/common";
import { POSTGRES_POOL } from "../../core/database/postgres.provider.js";
import { Pool } from "pg";
import { Register } from "./users.types.js";

@Injectable()
export class UsersRepository {
  constructor(@Inject(POSTGRES_POOL) private readonly db: Pool) {} 

  async create({ name, password }: Register) {
    const query = 'INSERT INTO users (name, password) VALUES ($1, $2) RETURNING *'
    const { rows } = await this.db.query(query, [name, password])
    return rows[0]
  }
}
