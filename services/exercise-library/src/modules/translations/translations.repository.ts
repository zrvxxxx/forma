import { Inject, Injectable } from '@nestjs/common';
import { Pool } from 'pg';

import { POSTGRES_POOL } from '#database/postgres.provider.js';

@Injectable()
export class TranslationsRepository {
  constructor(@Inject(POSTGRES_POOL) private readonly db: Pool) {}

  async get(lang: string) {
    const { rows } = await this.db.query(
      `
      SELECT 
        e.slug,
        t.name
      FROM exercise_types e
      LEFT JOIN exercise_type_translations t
        ON t.exercise_type_slug = e.slug AND t.lang = $1
      ORDER BY t.name
    `,
      [lang],
    );
    return rows as { slug: string; name: string }[];
  }
}
