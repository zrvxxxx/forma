import { Injectable } from '@nestjs/common'

import { Cursor } from '#cursor/cursor.service.js'

import { type CreateWorkout } from './dto/create-workout.js'
import { GetWorkouts } from './dto/get-workouts.js'
import { WorkoutsRepository } from './workouts.repository.js'

@Injectable()
export class WorkoutsService {
  constructor(
    private readonly repository: WorkoutsRepository,
    private readonly cursor: Cursor,
  ) {}

  async get(userId: string, data: GetWorkouts) {
    let cursor: null | { date: string; id: string } = null

    if (data.cursor) {
      cursor = this.cursor.decodeCursor(data.cursor) as { date: string; id: string }
    }

    const workouts = await this.repository.get(userId, {
      limit: data.limit,
      cursor: cursor as { date: string; id: string },
    })
    if (!workouts) {
      throw new Error()
    }

    if (workouts.length > 0 && workouts.length >= data.limit) {
      const lastWorkout = workouts[workouts.length - 1]

      const next_cursor = this.cursor.encodeCursor({
        id: lastWorkout.id,
        date: lastWorkout.date,
      })

      return {
        workouts,
        next_cursor,
      }
    }

    return { workouts }
  }

  async create(userId: string, data: CreateWorkout) {
    return await this.repository.create(userId, data)
  }
}
