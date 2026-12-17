import { describe, expect, it, vi } from 'vitest';

import type { ExercisesRepository } from './exercises.repository.js';
import { ExercisesService } from './exercises.service.js';

const repositoryMock = {
  get: vi.fn(),
};

describe('ExercisesService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('get delegates to the repository', async () => {
    const service = new ExercisesService(
      repositoryMock as unknown as ExercisesRepository,
    );

    repositoryMock.get.mockResolvedValue([
      { slug: 'squat' },
      { slug: 'bench' },
    ]);

    const result = await service.get('en');

    expect(repositoryMock.get).toHaveBeenCalledWith('en');
    expect(result).toEqual([{ slug: 'squat' }, { slug: 'bench' }]);
  });
});
