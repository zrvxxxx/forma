import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Pool } from 'pg';
import * as supertest from 'supertest';
import { describe, expect, it, beforeAll, afterAll } from 'vitest';

import { AppModule } from '../../src/app.module.js';
import { POSTGRES_POOL } from '../../src/core/database/postgres.provider.js';

describe('Exercises integration', () => {
  let app: INestApplication;
  let agent: ReturnType<typeof supertest.agent>;
  let pool: Pool;

  const SECRET_SERVICE_KEY = 'zxc12345678';

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api/v1');

    await app.init();
    agent = supertest.agent(app.getHttpServer());
    pool = app.get(POSTGRES_POOL);
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /exercises returns a list of exercises with slugs', async () => {
    const res = await agent
      .get('/api/v1/exercises')
      .set('x-secret-key', SECRET_SERVICE_KEY)
      .expect(200);

    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);

    const exercise = res.body.data[0];
    expect(exercise).toHaveProperty('slug');
    expect(typeof exercise.slug).toBe('string');
    expect(exercise.slug.length).toBeGreaterThan(0);
  });

  it('returns known exercise slugs', async () => {
    const res = await agent
      .get('/api/v1/exercises')
      .set('x-secret-key', SECRET_SERVICE_KEY)
      .expect(200);

    const slugs = res.body.data.map((e: { slug: string }) => e.slug);

    expect(slugs).toContain('squat');
    expect(slugs).toContain('wide-pull-up');
    expect(slugs).toContain('military-push-up');
  });
});
