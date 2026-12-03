import { describe, expect, it, vi } from 'vitest';

import { TranslationsController } from './translations.controller.js';
import type { TranslationsService } from './translations.service.js';

const serviceMock = {
  get: vi.fn(),
};

const makeController = () =>
  new TranslationsController(serviceMock as unknown as TranslationsService);

describe('TranslationsController', () => {
  it('returns translations for the requested language', async () => {
    const controller = makeController();
    serviceMock.get.mockResolvedValue([{ slug: 'squat', name: 'Приседания' }]);

    const result = await controller.get({ lang: 'ru' });

    expect(serviceMock.get).toHaveBeenCalledWith('ru');
    expect(result).toEqual({
      success: true,
      data: [{ slug: 'squat', name: 'Приседания' }],
    });
  });
});
