import { describe, expect, it, vi } from 'vitest';

import type { TranslationsRepository } from './translations.repository.js';
import { TranslationsService } from './translations.service.js';

const repositoryMock = {
  get: vi.fn(),
};

describe('TranslationsService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('get delegates to the repository with lang', async () => {
    const service = new TranslationsService(
      repositoryMock as unknown as TranslationsRepository,
    );

    repositoryMock.get.mockResolvedValue([
      { slug: 'squat', name: 'Приседания' },
    ]);

    const result = await service.get('ru');

    expect(repositoryMock.get).toHaveBeenCalledWith('ru');
    expect(result).toEqual([{ slug: 'squat', name: 'Приседания' }]);
  });
});
