import { Body, Controller, Get, HttpCode, Post, Req, Session, UseGuards } from '@nestjs/common'
import { Throttle } from '@nestjs/throttler'

import { Idempotent } from '#decorators/idempotent.js'
import { SessionAuthGuard } from '#guards/session-auth.js'

import { type AuthRequest } from './auth-request.js'
import { AuthService } from './auth.service.js'
import { CsrfToken } from './csrf-token.decorators.js'
import { Login } from './dto/login.js'
import { Register } from './dto/register.js'

@Controller('auth')
export class AuthController {
  constructor(private readonly service: AuthService) {}

  @Throttle({ default: { limit: 5, ttl: 3_600_000 } })
  @Idempotent()
  @Post('register')
  @HttpCode(201)
  async register(@Body() dto: Register, @Req() req: AuthRequest) {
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

  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  @Post('login')
  @HttpCode(200)
  async login(@Body() dto: Login, @Req() req: AuthRequest) {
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
