import { Injectable } from '@nestjs/common';
import { Register } from './dto/RegisterDto.js';

@Injectable()
export class AuthService {
  register(data: Register) {
    console.log(data)
  }
}
