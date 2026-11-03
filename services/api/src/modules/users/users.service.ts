import { Injectable } from "@nestjs/common";
import { UsersRepository } from "./users.repository.js";
import { Register } from "./users.types.js";

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async create(data: Register) {
    this.usersRepository.create(data)
  }
}
