import { NotFoundException } from '@nestjs/common';
import type { ConfigService } from '@nestjs/config';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { ExercisesRepository } from './exercises.repository.js';
import { ExercisesService } from './exercises.service.js';

const repositoryMock = {
  get: vi.fn(),
  getWithGroups: vi.fn(),
  getInfo: vi.fn(),
  existsBySlug: vi.fn(),
};

const configMock = {
  getOrThrow: vi.fn(),
};

const makeService = () =>
  new ExercisesService(
    repositoryMock as unknown as ExercisesRepository,
    configMock as unknown as ConfigService,
  );

describe('ExercisesService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    configMock.getOrThrow.mockReturnValue('https://media.example.com');
  });

  it('get delegates to the repository', async () => {
    const service = makeService();

    repositoryMock.get.mockResolvedValue([
      { slug: 'squat' },
      { slug: 'bench' },
    ]);

    const result = await service.get('en', undefined);

    expect(repositoryMock.get).toHaveBeenCalledWith('en');
    expect(result).toEqual([{ slug: 'squat' }, { slug: 'bench' }]);
  });

  it('get delegates to getWithGroups when groups are requested', async () => {
    const service = makeService();
    const exercises = [
      { slug: 'squat', name: 'Squat', group: 'legs', role: 'agonist' },
    ];
    repositoryMock.getWithGroups.mockResolvedValue(exercises);

    const result = await service.get('ru', 'groups');

    expect(repositoryMock.getWithGroups).toHaveBeenCalledWith('ru');
    expect(result).toEqual(exercises);
  });

  it('getInfo returns exercise details with a video URL', async () => {
    const service = makeService();
    const exercise = {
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
    };
    repositoryMock.existsBySlug.mockResolvedValue(true);
    repositoryMock.getInfo.mockResolvedValue(exercise);

    const result = await service.getInfo('ru', 'squat');

    expect(repositoryMock.existsBySlug).toHaveBeenCalledWith('squat');
    expect(repositoryMock.getInfo).toHaveBeenCalledWith('ru', 'squat');
    expect(result).toEqual({
      ...exercise,
      videoUrl: 'https://media.example.com/exercises/squat/video.mp4',
    });
  });

  it('getInfo returns a null video URL when media is missing', async () => {
    const service = makeService();
    const exercise = {
      slug: 'squat',
      name: 'Squat',
      media: null,
      muscles: [],
    };
    repositoryMock.existsBySlug.mockResolvedValue(true);
    repositoryMock.getInfo.mockResolvedValue(exercise);

    const result = await service.getInfo('en', 'squat');

    expect(result).toEqual({ ...exercise, videoUrl: null });
  });

  it('getInfo throws NotFoundException when the slug does not exist', async () => {
    const service = makeService();
    repositoryMock.existsBySlug.mockResolvedValue(false);

    await expect(service.getInfo('en', 'unknown')).rejects.toThrow(
      NotFoundException,
    );
    expect(repositoryMock.getInfo).not.toHaveBeenCalled();
  });
});
