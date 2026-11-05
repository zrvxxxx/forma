import { Injectable } from "@nestjs/common";
import { UsersRepository } from "./users.repository.js";
import { Register } from "./users.types.js";

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async create(data: Register) {
    return await this.usersRepository.create(data)
  }

  async existsByName(name: string) {
    return await this.usersRepository.existsByName(name)
  }

  async findByName(name: string) {
    return await this.usersRepository.findByName(name)
  }
}
