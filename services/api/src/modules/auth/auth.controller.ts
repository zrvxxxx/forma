import { Controller, HttpCode, Post } from "@nestjs/common";
import { AuthService } from "./auth.service.js";
import { ZodBody } from "@pipes/zod.pipe.js";
import { type Register, RegisterSchema } from "./dto/RegisterDto.js";

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService
  ) {}

  @Post('register')
  @HttpCode(201)
  async register(@ZodBody(RegisterSchema) dto: Register) {
    this.authService.register(dto) 
  }
}
