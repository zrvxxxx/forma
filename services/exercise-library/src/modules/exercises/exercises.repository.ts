import { Inject, Injectable } from '@nestjs/common';
import { Pool } from 'pg';

import { POSTGRES_POOL } from '#database/postgres.provider.js';

import { Exercise } from './exercises.entity.js';

@Injectable()
export class ExercisesRepository {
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

  async getWithGroups(lang: string) {
    const { rows } = await this.db.query(
      `
        SELECT e.slug, t.name, m.group_slug AS "group", MIN(em.role) AS "role"
        FROM exercise_types e
        JOIN exercise_type_translations t
          ON t.exercise_type_slug = e.slug AND t.lang = $1
        JOIN exercise_type_muscles em
          ON em.exercise_type_slug = e.slug
        JOIN muscles m
          ON m.slug = em.muscle_slug
        GROUP BY e.slug, t.name, m.group_slug
        ORDER BY t.name, m.group_slug;
    `,
      [lang],
    );
    return rows as Exercise[];
  }

  async getInfo(lang: string, slug: string) {
    const { rows } = await this.db.query(`
      SELECT
        e.slug,
        t.name,
        em.object_key AS "key",
        etm.muscle_slug AS "muscle",
        m.group_slug AS "group",
        etm.role
      FROM exercise_types e
      JOIN exercise_type_translations t
        ON t.exercise_type_slug = e.slug AND t.lang = $1
      JOIN exercise_type_muscles etm
        ON etm.exercise_type_slug = e.slug
      JOIN muscles m
        ON m.slug = etm.muscle_slug
      LEFT JOIN exercise_media em
        ON e.slug = em.exercise_type_slug
      WHERE e.slug = $2
      ORDER BY t.name, m.group_slug, etm.role, etm.muscle_slug;
    `, [lang, slug])
    return rows as (Exercise & { muscle: string, key: string | null })[]
  }
}
