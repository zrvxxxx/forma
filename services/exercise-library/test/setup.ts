import dotenv from 'dotenv';
import dotenvExpand from 'dotenv-expand';
import { afterEach, vi } from 'vitest';

const env = dotenv.config({
  path: '.env',
  override: true,
});
dotenvExpand.expand(env);

afterEach(() => {
  vi.restoreAllMocks();
});
