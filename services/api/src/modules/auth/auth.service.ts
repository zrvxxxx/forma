import { Injectable } from '@nestjs/common';
import { Register } from './dto/RegisterDto.js';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  register(data: Register) {
    this.usersService.create(data)
  }
}
