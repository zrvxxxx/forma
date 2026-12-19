import { describe, expect, it, vi } from 'vitest';

import type { ExercisesRepository } from './exercises.repository.js';
import { ExercisesService } from './exercises.service.js';

const repositoryMock = {
  get: vi.fn(),
  getWithGroups: vi.fn(),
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

    const result = await service.get('en', undefined);

    expect(repositoryMock.get).toHaveBeenCalledWith('en');
    expect(result).toEqual([{ slug: 'squat' }, { slug: 'bench' }]);
  });

  it('get delegates to getWithGroups when groups are requested', async () => {
    const service = new ExercisesService(
      repositoryMock as unknown as ExercisesRepository,
    );
    const exercises = [
      { slug: 'squat', name: 'Squat', group: 'legs', role: 'agonist' },
    ];
    repositoryMock.getWithGroups.mockResolvedValue(exercises);

    const result = await service.get('ru', 'groups');

    expect(repositoryMock.getWithGroups).toHaveBeenCalledWith('ru');
    expect(result).toEqual(exercises);
  });
});
