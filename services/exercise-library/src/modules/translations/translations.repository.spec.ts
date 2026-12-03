import type { Pool } from 'pg';
import { describe, expect, it, vi } from 'vitest';

import { TranslationsRepository } from './translations.repository.js';

describe('TranslationsRepository', () => {
  it('queries translations for the given language', async () => {
    const query = vi
      .fn()
      .mockResolvedValue({ rows: [{ slug: 'squat', name: 'Приседания' }] });
    const repository = new TranslationsRepository({
      query,
    } as unknown as Pool);

    const result = await repository.get('ru');

    expect(result).toEqual([{ slug: 'squat', name: 'Приседания' }]);
    const [sql, params] = query.mock.calls[0] as [string, unknown[]];
    expect(sql).toContain('LEFT JOIN exercise_type_translations');
    expect(params).toEqual(['ru']);
  });
});
