import { Controller, Get, HttpCode, Post, Req, Session, UseGuards } from '@nestjs/common'

import { Idempotent } from '#decorators/idempotent.js'
import { SessionAuthGuard } from '#guards/session-auth.js'
import { ZodBody } from '#pipes/zod.js'

import { type AuthRequest } from './auth-request.js'
import { AuthService } from './auth.service.js'
import { CsrfToken } from './csrf-token.decorators.js'
import { type Login, LoginSchema } from './dto/login.js'
import { type Register, RegisterSchema } from './dto/register.js'

@Controller('auth')
export class AuthController {
  constructor(private readonly service: AuthService) {}

  @Idempotent()
  @Post('register')
  @HttpCode(201)
  async register(@ZodBody(RegisterSchema) dto: Register, @Req() req: AuthRequest) {
    const user = await this.service.register(dto)

    req.session.userId = user.id

    const csrfToken = req.csrfToken()

    return {
      success: true,
      data: {
        user,
        csrfToken,
      },
    }
  }

  @Post('login')
  @HttpCode(200)
  async login(@ZodBody(LoginSchema) dto: Login, @Req() req: AuthRequest) {
    const user = await this.service.login(dto)

    req.session.userId = user.id

    const csrfToken = req.csrfToken()

    return {
      success: true,
      data: {
        user,
        csrfToken,
      },
    }
  }

  @UseGuards(SessionAuthGuard)
  @HttpCode(200)
  @Get('me')
  async me(@Session() session: Record<string, string>, @CsrfToken() csrfToken: string) {
    const userId = session.userId

    const user = await this.service.getMe(userId)

    return {
      success: true,
      data: {
        user,
        csrfToken,
      },
    }
  }
}
