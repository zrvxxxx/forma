import { describe, expect, it } from 'vitest';

import { GetSchema } from './get.js';
import type { Get } from './get.js';

describe('GetSchema', () => {
  it('accepts a valid lang', () => {
    const resultEn = GetSchema.safeParse({ lang: 'en' });
    const resultRu = GetSchema.safeParse({ lang: 'ru' });

    expect(resultEn.success).toBe(true);
    expect(resultRu.success).toBe(true);
    if (resultEn.success) {
      expect(resultEn.data).toMatchObject<Get>({ lang: 'en' });
    }
    if (resultRu.success) {
      expect(resultRu.data).toMatchObject<Get>({ lang: 'ru' });
    }
  });

  it('defaults lang to en', () => {
    const result = GetSchema.safeParse({});

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.lang).toBe('en');
    }
  });

  it('rejects an invalid lang', () => {
    const result = GetSchema.safeParse({ lang: 'fr' });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join('.') === 'lang')).toBe(
        true,
      );
    }
  });
});
