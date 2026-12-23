import type { Pool } from 'pg';
import { describe, expect, it, vi } from 'vitest';

import { ExercisesRepository } from './exercises.repository.js';

describe('ExercisesRepository', () => {
  it('queries exercises with translated names', async () => {
    const rows = [{ slug: 'squat', name: 'Squat' }];
    const query = vi.fn().mockResolvedValue({ rows });
    const repository = new ExercisesRepository({ query } as unknown as Pool);

    const result = await repository.get('en');

    expect(result).toEqual(rows);
    const [sql, params] = query.mock.calls[0] as [string, string[]];
    expect(params).toEqual(['en']);
    expect(sql).toContain('SELECT');
    expect(sql).toContain('e.slug');
    expect(sql).toContain('t.name');
    expect(sql).toContain('FROM exercise_types e');
    expect(sql).toContain('LEFT JOIN exercise_type_translations t');
    expect(sql).toContain('ON t.exercise_type_slug = e.slug AND t.lang = $1');
    expect(sql).toContain('ORDER BY t.name');
  });

  it('queries exercises with groups and roles', async () => {
    const rows = [
      { slug: 'squat', name: 'Squat', group: 'legs', role: 'agonist' },
    ];
    const query = vi.fn().mockResolvedValue({ rows });
    const repository = new ExercisesRepository({ query } as unknown as Pool);

    const result = await repository.getWithGroups('ru');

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
      ['ru'],
    );
  });

  it('queries exercise info with media and translated muscles', async () => {
    const rows = [
      {
        slug: 'squat',
        name: 'Приседания',
        media: 'exercises/squat/video.mp4',
        muscles: [
          {
            muscle: 'quadriceps',
            name: 'Квадрицепс',
            group: 'legs',
            role: 'agonist',
          },
        ],
      },
    ];
    const query = vi.fn().mockResolvedValue({ rows });
    const repository = new ExercisesRepository({ query } as unknown as Pool);

    const result = await repository.getInfo('ru', 'squat');

    expect(result).toEqual(rows[0]);
    const [sql, params] = query.mock.calls[0] as [string, string[]];
    expect(params).toEqual(['ru', 'squat']);
    expect(sql).toContain('exercise_media');
    expect(sql).toContain("'name', mt.name");
    expect(sql).toContain('JOIN muscle_translations mt');
    expect(sql).toContain('WHERE e.slug = $2');
  });

  it('checks whether an exercise slug exists', async () => {
    const query = vi.fn().mockResolvedValue({ rows: [{ exists: true }] });
    const repository = new ExercisesRepository({ query } as unknown as Pool);

    const result = await repository.existsBySlug('squat');

    expect(result).toBe(true);
    const [sql, params] = query.mock.calls[0] as [string, string[]];
    expect(params).toEqual(['squat']);
    expect(sql).toContain('SELECT EXISTS');
    expect(sql).toContain('FROM exercise_types AS e');
    expect(sql).toContain('WHERE e.slug = $1');
  });

  it('returns false when an exercise slug does not exist', async () => {
    const query = vi.fn().mockResolvedValue({ rows: [{ exists: false }] });
    const repository = new ExercisesRepository({ query } as unknown as Pool);

    await expect(repository.existsBySlug('unknown')).resolves.toBe(false);
  });
});
