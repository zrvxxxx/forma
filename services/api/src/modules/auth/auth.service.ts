import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common'

import { UsersService } from '../users/users.service.js'

import { Login } from './dto/login.js'
import { Register } from './dto/register.js'
import { PasswordService } from './password.service.js'

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly password: PasswordService,
  ) {}

  async register({ name, password }: Register) {
    const isUserExist = await this.users.existsByName(name)
    if (isUserExist) {
      throw new ConflictException('Пользователь с таким именем уже существует')
    }

    const hashPassword = await this.password.hash(password)

    return await this.users.create({
      name,
      password: hashPassword,
    })
  }

  async login({ login, password }: Login) {
    const user = await this.users.findByName(login)
    if (!user) {
      throw new UnauthorizedException()
    }

    const isValid = await this.password.verify(user.password, password)
    if (!isValid) {
      throw new UnauthorizedException()
    }

    return {
      id: user.id,
      name: user.name,
    }
  }

  async getMe(userId: string) {
    return await this.users.getById(userId)
  }
}
