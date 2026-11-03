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

  async register(data: Register) {
    const hashPassword = await this.password.hash(data.password)

    this.users.create({ 
      name: data.name,
      password: hashPassword
    })
  }
}
