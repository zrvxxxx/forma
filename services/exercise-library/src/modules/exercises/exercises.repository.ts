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
    const { rows } = await this.db.query(
      `
      SELECT
        e.slug,
        t.name,
        (
          SELECT em.object_key
          FROM exercise_media em
          WHERE em.exercise_type_slug = e.slug
          ORDER BY em.sort_order
          LIMIT 1
        ) AS media,
        (
          SELECT coalesce(
            jsonb_agg(
                jsonb_build_object(
                    'muscle', etm.muscle_slug,
                    'group', m.group_slug,
                    'role', etm.role,
                    'name', mt.name
                )
                ORDER BY m.group_slug, etm.role, etm.muscle_slug
            ),
            '[]'::jsonb
          )
          FROM exercise_type_muscles etm
          JOIN muscles m ON m.slug = etm.muscle_slug
          JOIN muscle_translations mt ON mt.muscle_slug = m.slug AND mt.lang = $1
          WHERE etm.exercise_type_slug = e.slug
        ) AS muscles
      FROM exercise_types e
      JOIN exercise_type_translations t
        ON t.exercise_type_slug = e.slug AND t.lang = $1
      WHERE e.slug = $2;
    `,
      [lang, slug],
    );
    return rows[0] as {
      slug: string;
      name: string;
      media: string | null;
      muscles: { role: string; group: string; muscle: string; name: string }[];
    };
  }

  async existsBySlug(slug: string) {
    const { rows } = await this.db.query(
      `
      SELECT EXISTS (
        SELECT 1
        FROM exercise_types AS e
        WHERE e.slug = $1
      );
    `,
      [slug],
    );
    return (rows[0]?.exists as boolean) ?? false;
  }
}
