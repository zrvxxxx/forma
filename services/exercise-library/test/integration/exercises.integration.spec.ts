import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import * as supertest from 'supertest';
import { describe, expect, it, beforeAll, afterAll } from 'vitest';

import { AppModule } from '../../src/app.module.js';

describe('Exercises integration', () => {
  let app: INestApplication;
  let agent: ReturnType<typeof supertest.agent>;

  const SECRET_SERVICE_KEY = process?.env?.SECRET_SERVICE_KEY ?? '12345';

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api/v1');

    await app.init();
    agent = supertest.agent(app.getHttpServer());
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

  it('returns muscle groups only when include=groups is requested', async () => {
    const defaultRes = await agent
      .get('/api/v1/exercises?lang=en')
      .set('x-secret-key', SECRET_SERVICE_KEY)
      .expect(200);

    expect(defaultRes.body.data[0]).not.toHaveProperty('group');

    const res = await agent
      .get('/api/v1/exercises?lang=ru&include=groups')
      .set('x-secret-key', SECRET_SERVICE_KEY)
      .expect(200);

    const squat = res.body.data.find(
      (e: { slug: string }) => e.slug === 'squat',
    );
    expect(squat).toMatchObject({
      slug: 'squat',
      name: 'Приседания',
      group: expect.any(String),
      role: expect.any(String),
    });
  });

  it('rejects an unsupported include value', async () => {
    await agent
      .get('/api/v1/exercises?include=unknown')
      .set('x-secret-key', SECRET_SERVICE_KEY)
      .expect(400);
  });
});
