import { Inject, Injectable } from '@nestjs/common'
import { Pool } from 'pg'

import { POSTGRES_POOL } from '../../core/database/postgres.provider.js'

import { type CreateWorkout } from './dto/create-workout.js'
import { Workout } from './workouts.entity.js'

@Injectable()
export class WorkoutsRepository {
  constructor(@Inject(POSTGRES_POOL) private readonly db: Pool) {}

  async get(userId: string, workoutId: string) {
    const query = `
      SELECT
    w.name,
    w.review,
    w.next_note AS "nextNote",
    TO_CHAR(w.performed_on, 'YYYY-MM-DD') AS date,
    COALESCE((
        SELECT JSON_AGG(
            JSON_BUILD_OBJECT(
                'id', e.id,
                'slug', e.slug,
                'restType', e.rest_type,
                'restTime', e.rest_time,
                'sets', COALESCE((
                    SELECT JSON_AGG(
                        JSON_BUILD_OBJECT(
                            'id', s.id,
                            'weight', s.weight,
                            'repetitions', s.repetitions,
                            'restTime', s.rest_time
                        ) ORDER BY s.position
                    )
                    FROM sets s
                    WHERE s.exercise_id = e.id
                ), '[]'::json)
            ) ORDER BY e.position
        )
        FROM exercises e
        WHERE e.workout_id = w.id
    ), '[]'::json) AS exercises
FROM workouts w
WHERE w.id = $1
  AND w.owner_id = $2
LIMIT 1;
    `
    const { rows } = await this.db.query(query, [workoutId, userId])
    return (rows?.[0] as Workout) ?? null
  }

  async getAll(
    userId: string,
    { limit, cursor }: { limit: number; cursor: { date: string; createdAt: string; id: string } },
  ) {
    const params = [userId, limit]
    let cursorCondition = ''

    if (cursor) {
      params.push(cursor.date, cursor.createdAt, cursor.id)
      cursorCondition = `AND (w.performed_on, w.created_at, w.id) < ($3, $4, $5)`
    }

    const query = `
      SELECT 
        w.id AS id, 
        w.name AS name,
        w.review AS review, 
        w.next_note AS "nextNote", 
        w.created_at as "createdAt",
        to_char(w.performed_on, 'YYYY-MM-DD') AS date, 
        COALESCE((
          SELECT json_agg(
            json_build_object(
              'id', e.id, 
              'slug', e.slug, 
              'restType', e.rest_type, 
              'restTime', e.rest_time, 
              'sets', COALESCE((
                SELECT json_agg(
                  json_build_object(
                    'id', s.id, 
                    'weight', s.weight, 
                    'repetitions', s.repetitions, 
                    'restTime', s.rest_time
                  ) ORDER BY s.position
                ) FROM sets s WHERE s.exercise_id = e.id
              ), '[]'::json)
            ) ORDER BY e.position
          ) FROM exercises e WHERE e.workout_id = w.id
        ), '[]'::json) AS exercises
      FROM workouts w 
      WHERE w.owner_id = $1
      ${cursorCondition}
      ORDER BY w.performed_on DESC, w.created_at DESC, w.id DESC
      LIMIT $2;
    `
    const { rows } = await this.db.query(query, params)
    return rows as Workout[] | []
  }

  async create(userId: string, data: CreateWorkout) {
    const client = await this.db.connect()

    try {
      await client.query('BEGIN')

      const {
        rows: [workout],
      } = await client.query<{ id: string }>(
        `INSERT INTO workouts (owner_id, name, review, next_note, performed_on)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id
    `,
        [userId, data.name, data.review, data.nextNote, data.date],
      )

      for (const [i, ex] of data.exercises.entries()) {
        const {
          rows: [exercise],
        } = await client.query<{ id: string }>(
          `
        INSERT INTO exercises (workout_id, slug, rest_type, rest_time, position)
        VALUES ($1, $2, $3, $4, $5) RETURNING id
      `,
          [workout.id, ex.slug, ex.timeMode, ex.restTime, i],
        )

        await client.query(
          `
        INSERT INTO sets (exercise_id, exercise_rest_type, weight, repetitions, rest_time, position)
        SELECT $1::uuid, $2::varchar, t.weight, t.repetitions, t.rest_time, t.pos
        FROM unnest($3::numeric[], $4::smallint[], $5::smallint[], $6::smallint[]) 
        AS t(weight, repetitions, rest_time, pos)
      `,
          [
            exercise.id,
            ex.timeMode,
            ex.sets.map((s) => s.weight),
            ex.sets.map((s) => s.repetitions),
            ex.sets.map((s) => s.restTime ?? null),
            ex.sets.map((_, j) => j),
          ],
        )
      }

      await client.query('COMMIT')
      return { id: workout.id }
    } catch (err) {
      await client.query('ROLLBACK')
      throw err
    } finally {
      client.release()
    }
  }

  async getExercises(userId: string, exerciseSlug: string) {
    const query = `
      SELECT
        to_char(w.performed_on, 'YYYY-MM-DD') AS date,
        e.slug AS slug,
        e.rest_type AS "restType",
        e.rest_time AS "restTime",
        w.name AS name,
        COALESCE((
          SELECT json_agg(
            json_build_object(
                'weight', s.weight,
                'repetitions', s.repetitions,
                'restTime', s.rest_time
            ) ORDER BY s.position
          )
          FROM sets s
          WHERE s.exercise_id = e.id
        ), '[]'::json) AS sets
      FROM workouts w
      JOIN exercises e ON e.workout_id = w.id
      WHERE w.performed_on >= CURRENT_DATE - INTERVAL '1 year'
      AND w.performed_on <= CURRENT_DATE
      AND w.owner_id = $1
      AND e.slug = $2
      ORDER BY w.performed_on DESC, e.position;
    `
    const { rows } = await this.db.query(query, [userId, exerciseSlug])
    return rows as {
      date: string
      slug: string
      restType: string
      restTime: number | null
      name: string | null
      sets: { weight: number | null; repetitions: number | null; restTime: number | null }[]
    }[]
  }

  async getExerciseSlugs(userId: string) {
    const query = `
      SELECT DISTINCT
        e.slug
      FROM exercises e
      JOIN workouts w ON e.workout_id = w.id
      WHERE w.owner_id = $1
      ORDER BY e.slug
    `
    const { rows } = await this.db.query(query, [userId])
    return (rows as { slug: string }[]) || []
  }

  async getDates(userId: string) {
    const query = `
      SELECT DISTINCT 
        to_char(performed_on, 'YYYY-MM-DD') AS date
        FROM workouts
      WHERE owner_id = $1
      ORDER BY date DESC
    `
    const { rows } = await this.db.query(query, [userId])
    return rows as { date: string }[] | []
  }

  async delete(userId: string, workoutId: string) {
    const query = `
      DELETE FROM workouts
      WHERE owner_id = $1 AND id = $2
      RETURNING id;
    `
    const { rowCount } = await this.db.query(query, [userId, workoutId])
    return rowCount === 1
  }
}
