import { Inject, Injectable } from "@nestjs/common";
import { POSTGRES_POOL } from "../../core/database/postgres.provider.js";
import { Pool } from "pg";
import { Register } from "./users.types.js";

@Injectable()
export class UsersRepository {
  constructor(@Inject(POSTGRES_POOL) private readonly db: Pool) {} 

  async create({ name, password }: Register) {
    const query = 'INSERT INTO users (name, password) VALUES ($1, $2) RETURNING name, id'
    const { rows } = await this.db.query(query, [name, password])
    return rows[0]
  }

  async existsByName(name: string): Promise<boolean> {
    const query = 'SELECT EXISTS (SELECT 1 FROM users WHERE name = $1)'
    const { rows } = await this.db.query(query, [name])
    return rows[0].exists
  }

  async findByName(name: string) {
    const query = 'SELECT id, name, password FROM users WHERE name = $1 LIMIT 1'
    const { rows } = await this.db.query(query, [name])
    return rows[0] ?? null
  }
}
