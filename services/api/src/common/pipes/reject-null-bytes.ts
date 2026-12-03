import { PipeTransform, Injectable, ArgumentMetadata, BadRequestException } from '@nestjs/common'

const MAX_DEPTH = 32

@Injectable()
export class RejectNullBytesPipe implements PipeTransform {
  transform(value: unknown, metadata: ArgumentMetadata) {
    if (metadata.type === 'custom') {
      return value
    }
    this.check(value, 0)
    return value
  }

  private check(value: unknown, depth: number): void {
    if (depth > MAX_DEPTH) {
      throw new BadRequestException('Payload is nested too deeply')
    }
    if (typeof value === 'string') {
      if (value.includes('\0')) {
        throw new BadRequestException('Null bytes are not allowed')
      }
      return
    }
    if (Array.isArray(value)) {
      for (const item of value) {
        this.check(item, depth + 1)
      }
      return
    }
    if (this.isPlainObject(value)) {
      for (const key of Object.keys(value)) {
        if (key.includes('\0')) {
          throw new BadRequestException('Null bytes are not allowed')
        }
        this.check(value[key], depth + 1)
      }
    }
  }

  private isPlainObject(v: unknown): v is Record<string, unknown> {
    if (v === null || typeof v !== 'object') {
      return false
    }
    const proto = Object.getPrototypeOf(v)
    return proto === Object.prototype || proto === null
  }
}
