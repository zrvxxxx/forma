import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ExercisesController } from './exercises.controller.js';
import type { ExercisesService } from './exercises.service.js';

const serviceMock = {
  get: vi.fn(),
  getInfo: vi.fn(),
};

const makeController = () =>
  new ExercisesController(serviceMock as unknown as ExercisesService);

describe('ExercisesController', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns the exercises from the service', async () => {
    const controller = makeController();
    serviceMock.get.mockResolvedValue([{ slug: 'squat' }]);

    const result = await controller.get({ lang: 'en' });

    expect(serviceMock.get).toHaveBeenCalledWith('en', undefined);
    expect(result).toEqual({ success: true, data: [{ slug: 'squat' }] });
  });

  it('passes include to the service', async () => {
    const controller = makeController();
    const exercises = [
      { slug: 'squat', name: 'Squat', group: 'legs', role: 'agonist' },
    ];
    serviceMock.get.mockResolvedValue(exercises);

    const result = await controller.get({ lang: 'ru', include: 'groups' });

    expect(serviceMock.get).toHaveBeenCalledWith('ru', 'groups');
    expect(result).toEqual({ success: true, data: exercises });
  });

  it('returns exercise info from the service', async () => {
    const controller = makeController();
    const exercise = {
      slug: 'squat',
      name: 'Squat',
      media: 'exercises/squat/video.mp4',
      videoUrl: 'https://media.example.com/exercises/squat/video.mp4',
      muscles: [],
    };
    serviceMock.getInfo.mockResolvedValue(exercise);

    const result = await controller.getInfo({ slug: 'squat' }, { lang: 'en' });

    expect(serviceMock.getInfo).toHaveBeenCalledWith('en', 'squat');
    expect(result).toEqual({ success: true, data: exercise });
  });
});
