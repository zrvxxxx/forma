import type { Pool } from 'pg';
import { describe, expect, it, vi } from 'vitest';

import { ExercisesRepository } from './exercises.repository.js';

describe('ExercisesRepository', () => {
  it('queries all exercise slugs', async () => {
    const rows = [{ slug: 'squat', name: 'Squat', group: 'legs', role: 'agonist' }];
    const query = vi.fn().mockResolvedValue({ rows });
    const repository = new ExercisesRepository({ query } as unknown as Pool);

    const result = await repository.get('en');

    expect(result).toEqual(rows);
    expect(query).toHaveBeenCalledWith(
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
      ['en'],
    );
  });
});
