import { Inject, Injectable } from '@nestjs/common'
import { Pool } from 'pg'

import { POSTGRES_POOL } from '../../core/database/postgres.provider.js'

import { Register } from './users.types.js'

@Injectable()
export class UsersRepository {
  constructor(@Inject(POSTGRES_POOL) private readonly db: Pool) {}

  async getById(userId: string) {
    const query = 'SELECT name FROM users WHERE id = $1 LIMIT 1'
    const { rows } = await this.db.query(query, [userId])
    return rows[0] as { name: string }
  }

  async create({ name, password }: Register): Promise<{ name: string; id: string }> {
    const query = 'INSERT INTO users (name, password) VALUES ($1, $2) RETURNING name, id'
    const { rows } = await this.db.query(query, [name, password])
    return rows[0] as { name: string; id: string }
  }

  async existsByName(name: string): Promise<boolean> {
    const query = 'SELECT EXISTS (SELECT 1 FROM users WHERE name = $1)'
    const { rows } = await this.db.query<{ exists: boolean }>(query, [name])
    return rows[0].exists
  }

  async findByName(name: string): Promise<{ id: string; name: string; password: string } | null> {
    const query = 'SELECT id, name, password FROM users WHERE name = $1 LIMIT 1'
    const { rows } = await this.db.query<{ id: string; name: string; password: string }>(query, [
      name,
    ])
    return rows[0] ?? null
  }
}
