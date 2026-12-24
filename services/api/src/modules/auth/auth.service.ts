import { Injectable } from '@nestjs/common'
import { PinoLogger } from 'nestjs-pino'

import { InvalidCredentialsError } from '#exceptions/invalid-credentials.js'
import { UserAlreadyExistsError } from '#exceptions/user-already-exists.js'

import { UsersService } from '../users/users.service.js'

import { Login } from './dto/login.js'
import { Register } from './dto/register.js'
import { PasswordService } from './password.service.js'

@Injectable()
export class AuthService {
  private readonly DUMMY_HASH =
    '$argon2id$v=19$m=65536,t=3,p=4$c29tZXNhbHRzb21lc2FsdA$RdescudvJCsgt3ub+b+dWRWJTmaaJObG'

  constructor(
    private readonly users: UsersService,
    private readonly password: PasswordService,
    private readonly logger: PinoLogger,
  ) {}

  async register({ name, password }: Register) {
    const isUserExist = await this.users.existsByName(name)
    if (isUserExist) {
      this.logger.warn({ reason: 'username_taken', username: name }, 'Registration conflict')
      throw new UserAlreadyExistsError()
    }

    const hashPassword = await this.password.hash(password)

    const newUser = await this.users.create({
      name,
      password: hashPassword,
    })

    this.logger.info({ userId: newUser.id }, 'User registered')
    return newUser
  }

  async login({ login, password }: Login) {
    const user = await this.users.findByName(login)
    if (!user) {
      await this.password.verify(this.DUMMY_HASH, password)
      this.logger.warn({ reason: 'user_not_found', login }, 'Login failed')
      throw new InvalidCredentialsError()
    }

    const isValid = await this.password.verify(user.password, password)
    if (!isValid) {
      this.logger.warn(
        { reason: 'invalid_password', userId: user.id, username: user.name },
        'Login failed',
      )
      throw new InvalidCredentialsError()
    }

    this.logger.info({ userId: user.id, username: user.name }, 'User logged in')
    return {
      id: user.id,
      name: user.name,
    }
  }

  async getMe(userId: string) {
    return await this.users.getById(userId)
  }
}
