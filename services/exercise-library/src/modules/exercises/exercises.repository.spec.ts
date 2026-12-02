import type { Pool } from 'pg';
import { describe, expect, it, vi } from 'vitest';

import { ExercisesRepository } from './exercises.repository.js';

describe('ExercisesRepository', () => {
  it('queries all exercise slugs', async () => {
    const query = vi.fn().mockResolvedValue({ rows: [{ slug: 'squat' }] });
    const repository = new ExercisesRepository({ query } as unknown as Pool);

    const result = await repository.get();

    expect(result).toEqual([{ slug: 'squat' }]);
    expect(query).toHaveBeenCalledWith('SELECT slug FROM exercise_types');
  });
});
