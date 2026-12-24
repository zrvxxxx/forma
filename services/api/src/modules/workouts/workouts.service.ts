import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common'
import { PinoLogger } from 'nestjs-pino'

import { Cursor } from '#cursor/cursor.service.js'

import { ExercisesClient } from '../exercises/exercises.client.js'

import { type CreateWorkout } from './dto/create-workout.js'
import { GetWorkouts } from './dto/get-workouts.js'
import { WorkoutsRepository } from './workouts.repository.js'

@Injectable()
export class WorkoutsService {
  constructor(
    private readonly repository: WorkoutsRepository,
    private readonly exercises: ExercisesClient,
    private readonly cursor: Cursor,
    private readonly logger: PinoLogger,
  ) {}

  async get(userId: string, workoutId: string, lang: 'ru' | 'en') {
    const workout = await this.repository.get(userId, workoutId)
    if (!workout) {
      throw new NotFoundException('Такая тренировка отсутствует')
    }

    const exercises = await this.exercises.getExercises(lang, 'groups')

    const newWorkout = {
      ...workout,
      exercises: workout.exercises.map((exercise) => {
        if (exercise.restType === 'base') {
          return {
            id: exercise.id,
            name: (
              exercises.find((translation) => translation.slug === exercise.slug) as {
                slug: string
                name: string
              }
            ).name,
            restTime: exercise.restTime,
            restType: exercise.restType,
            sets: exercise.sets,
            groups: exercises
              .filter((e) => exercise.slug === e.slug)
              .map((e) => ({ group: e.group, role: e.role })),
          }
        }

        return {
          id: exercise.id,
          name: (
            exercises.find((translation) => translation.slug === exercise.slug) as {
              slug: string
              name: string
            }
          ).name,
          restType: exercise.restType,
          sets: exercise.sets,
          groups: exercises
            .filter((e) => exercise.slug === e.slug)
            .map((e) => ({ group: e.group, role: e.role })),
        }
      }),
    }

    return newWorkout
  }

  async getAll(userId: string, data: GetWorkouts) {
    let cursor: null | { date: string; createdAt: string; id: string } = null

    if (data.cursor) {
      cursor = this.cursor.decodeCursor(data.cursor) as {
        date: string
        createdAt: string
        id: string
      }
    }

    const workouts = await this.repository.getAll(userId, {
      limit: data.limit,
      cursor: cursor as { date: string; createdAt: string; id: string },
    })
    if (!workouts) {
      throw new InternalServerErrorException()
    }

    const exerciseTranslations = (await this.exercises.getExercises(data.lang)) as {
      slug: string
      name: string
    }[]

    const newWorkouts = workouts.map((workout) => {
      return {
        id: workout.id,
        name: workout.name,
        review: workout.review,
        nextNote: workout.nextNote,
        date: workout.date,
        exercises: workout.exercises.map((exercise) => {
          if (exercise.restType === 'base') {
            return {
              id: exercise.id,
              name: (
                exerciseTranslations.find((translation) => translation.slug === exercise.slug) as {
                  slug: string
                  name: string
                }
              ).name,
              restTime: exercise.restTime,
              restType: exercise.restType,
              sets: exercise.sets,
            }
          }

          return {
            id: exercise.id,
            name: (
              exerciseTranslations.find((translation) => translation.slug === exercise.slug) as {
                slug: string
                name: string
              }
            ).name,
            restType: exercise.restType,
            sets: exercise.sets,
          }
        }),
      }
    })

    if (workouts.length > 0 && workouts.length >= data.limit) {
      const lastWorkout = workouts[workouts.length - 1]

      const next_cursor = this.cursor.encodeCursor({
        id: lastWorkout.id,
        createdAt: lastWorkout.createdAt,
        date: lastWorkout.date,
      })

      return {
        workouts: newWorkouts,
        next_cursor,
      }
    }

    return { workouts: newWorkouts }
  }

  async getExercises(userId: string, exerciseSlug: string) {
    const slugs = await this.exercises.getSlugs()

    if (!slugs.has(exerciseSlug)) {
      throw new BadRequestException(`Неизвестное упражнение`)
    }

    const exercises = await this.repository.getExercises(userId, exerciseSlug)

    return exercises.map((session) => ({
      date: session.date,
      restType: session.restType,
      restTime: session.restTime,
      slug: session.slug,
      name: session.name,
      sets: session.sets.map((set) => ({
        weight: set.weight,
        repetitions: set.repetitions ?? 0,
        restTime: set.restTime,
      })),
    }))
  }

  async getUserExercises(userId: string, lang: 'en' | 'ru') {
    const exerciseTranslations = (await this.exercises.getExercises(lang)) as {
      slug: string
      name: string
    }[]

    const exercises = await this.repository.getExerciseSlugs(userId)

    return exercises.map((exercise) => {
      return exerciseTranslations.find((e) => e.slug === exercise.slug)
    })
  }

  async getDates(userId: string) {
    return this.repository.getDates(userId)
  }

  async create(userId: string, data: CreateWorkout) {
    const slugs = await this.exercises.getSlugs()

    if (!data.exercises.every(({ slug }) => slugs.has(slug))) {
      throw new BadRequestException(`Неизвестное упражнение`)
    }

    const workout = await this.repository.create(userId, data)

    this.logger.info({ userId, workoutId: workout.id }, 'Workout created')
    return workout
  }

  async delete(userId: string, workoutId: string) {
    const isDelete = await this.repository.delete(userId, workoutId)
    if (!isDelete) {
      throw new NotFoundException('Тренировка отсутствует')
    }
  }
}
