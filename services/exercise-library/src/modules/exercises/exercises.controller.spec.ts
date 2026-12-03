import { describe, expect, it, vi } from 'vitest';

import { ExercisesController } from './exercises.controller.js';
import type { ExercisesService } from './exercises.service.js';

const serviceMock = {
  get: vi.fn(),
};

const makeController = () =>
  new ExercisesController(serviceMock as unknown as ExercisesService);

describe('ExercisesController', () => {
  it('returns the exercises from the service', async () => {
    const controller = makeController();
    serviceMock.get.mockResolvedValue([{ slug: 'squat' }]);

    const result = await controller.get();

    expect(serviceMock.get).toHaveBeenCalled();
    expect(result).toEqual({ success: true, data: [{ slug: 'squat' }] });
  });
});
