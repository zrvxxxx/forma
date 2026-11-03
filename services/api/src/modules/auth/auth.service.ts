import { Injectable } from '@nestjs/common';
import { Register } from './dto/RegisterDto.js';
import { UsersService } from '../users/users.service.js';
import { PasswordService } from './password.service.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly password: PasswordService
  ) {}

  async register({ name, password }: Register) {
    const isUserExist = await this.users.existsByName(name)
    if (isUserExist) {
      return
    }

    const hashPassword = await this.password.hash(password)

    this.users.create({ 
      name,
      password: hashPassword
    })
  }
}
