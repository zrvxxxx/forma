import crypto from 'crypto'

import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

import { BadUserRequestException } from '#exceptions/bad-request.js'

@Injectable()
export class Cursor {
  private readonly KEY: Buffer

  constructor(private readonly configService: ConfigService) {
    this.KEY = Buffer.from(this.configService.getOrThrow<string>('CURSOR_KEY'), 'base64')
    if (this.KEY.length !== 32) {
      throw new Error('CURSOR_KEY must be 32 bytes (base64-encoded)')
    }
  }

  encodeCursor(obj: unknown) {
    const iv = crypto.randomBytes(12)
    const cipher = crypto.createCipheriv('aes-256-gcm', this.KEY, iv)
    const enc = Buffer.concat([cipher.update(JSON.stringify(obj), 'utf8'), cipher.final()])
    const tag = cipher.getAuthTag()
    return Buffer.concat([iv, tag, enc]).toString('base64url')
  }

  decodeCursor(str: string) {
    try {
      const buf = Buffer.from(str, 'base64url')
      const iv = buf.subarray(0, 12)
      const tag = buf.subarray(12, 28)
      const enc = buf.subarray(28)
      const decipher = crypto.createDecipheriv('aes-256-gcm', this.KEY, iv)
      decipher.setAuthTag(tag)
      const dec = Buffer.concat([decipher.update(enc), decipher.final()])
      return JSON.parse(dec.toString('utf8')) as unknown
    } catch {
      throw new BadUserRequestException('невалидный курсор')
    }
  }
}
