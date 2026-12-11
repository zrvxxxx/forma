import { Injectable } from '@nestjs/common'

import { WorkoutsService } from '../workouts/workouts.service.js'

import { UsersRepository } from './users.repository.js'
import { Register } from './users.types.js'

@Injectable()
export class UsersService {
  constructor(
    private readonly repository: UsersRepository,
    private readonly workouts: WorkoutsService,
  ) {}

  async getById(userId: string) {
    return await this.repository.getById(userId)
  }

  async create(data: Register) {
    return await this.repository.create(data)
  }

  async existsByName(name: string) {
    return await this.repository.existsByName(name)
  }

  async findByName(name: string) {
    return await this.repository.findByName(name)
  }

  async getExercises(userId: string, lang: 'en' | 'ru') {
    return await this.workouts.getUserExercises(userId, lang)
  }
}
