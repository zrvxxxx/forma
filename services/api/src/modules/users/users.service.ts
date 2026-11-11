import { Injectable } from '@nestjs/common'

import { UsersRepository } from './users.repository.js'
import { Register } from './users.types.js'

@Injectable()
export class UsersService {
  constructor(private readonly repository: UsersRepository) {}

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
}
