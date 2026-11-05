import { Controller, HttpCode, Post, Req } from "@nestjs/common";
import { ZodBody } from "#pipes/zod.pipe.js";
import { AuthService } from "./auth.service.js";
import { type Register, RegisterSchema } from "./dto/register.js";
import { type Login, LoginSchema } from "./dto/login.js";
import { type AuthRequest } from './auth-request.js';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService
  ) {}

  @Post('register')
  @HttpCode(201)
  async register(@ZodBody(RegisterSchema) dto: Register, @Req() req: AuthRequest) {
    const user = await this.authService.register(dto) 

    req.session.userId = user.id

    return {
      success: true,
      data: user
    }
  }

  @Post('login')
  @HttpCode(200)
  async login(@ZodBody(LoginSchema) dto: Login, @Req() req: AuthRequest) {
    const user = await this.authService.login(dto)

    req.session.userId = user.id

    return {
      success: true,
      data: user
    }
  }
}
