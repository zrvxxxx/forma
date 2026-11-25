import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Pool } from 'pg';
import * as supertest from 'supertest';
import { describe, expect, it, beforeAll, afterAll } from 'vitest';

import { AppModule } from '../../src/app.module.js';
import { POSTGRES_POOL } from '../../src/core/database/postgres.provider.js';

describe('Translations integration', () => {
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

  it('GET /translations?lang=en returns exercises with English names', async () => {
    const res = await agent
      .get('/api/v1/translations?lang=en')
      .set('x-secret-key', SECRET_SERVICE_KEY)
      .expect(200);

    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);

    const exercise = res.body.data.find(
      (e: { slug: string }) => e.slug === 'squat',
    );
    expect(exercise).toBeDefined();
    expect(exercise.name).toBe('Squat');
  });

  it('GET /translations?lang=ru returns exercises with Russian names', async () => {
    const res = await agent
      .get('/api/v1/translations?lang=ru')
      .set('x-secret-key', SECRET_SERVICE_KEY)
      .expect(200);

    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);

    const exercise = res.body.data.find(
      (e: { slug: string }) => e.slug === 'squat',
    );
    expect(exercise).toBeDefined();
    expect(exercise.name).toBe('Приседания');
  });

  it('defaults lang to en when not provided', async () => {
    const resEn = await agent
      .get('/api/v1/translations')
      .set('x-secret-key', SECRET_SERVICE_KEY)
      .expect(200);
    const resExplicit = await agent
      .get('/api/v1/translations?lang=en')
      .set('x-secret-key', SECRET_SERVICE_KEY)
      .expect(200);

    expect(resEn.body.data).toEqual(resExplicit.body.data);

    const squat = resEn.body.data.find(
      (e: { slug: string }) => e.slug === 'squat',
    );
    expect(squat.name).toBe('Squat');
  });

  it('rejects invalid lang', async () => {
    await agent
      .get('/api/v1/translations?lang=fr')
      .set('x-secret-key', SECRET_SERVICE_KEY)
      .expect(400);
  });

  it('returns all expected exercises in English', async () => {
    const res = await agent
      .get('/api/v1/translations?lang=en')
      .set('x-secret-key', SECRET_SERVICE_KEY)
      .expect(200);

    const slugs = res.body.data.map((e: { slug: string }) => e.slug);

    expect(slugs).toContain('squat');
    expect(slugs).toContain('wide-pull-up');
    expect(slugs).toContain('military-push-up');
    expect(slugs).toContain('diamond-push-up');
    expect(slugs).toContain('forward-lean-dip');
    expect(slugs).toContain('medium-pull-up');
    expect(slugs).toContain('medium-push-up');
    expect(slugs).toContain('upright-dip');
    expect(slugs).toContain('wide-push-up');
  });
});
