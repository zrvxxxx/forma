import { PipeTransform, Injectable, ArgumentMetadata, BadRequestException } from '@nestjs/common'

const MAX_DEPTH = 32

@Injectable()
export class StripNullBytesPipe implements PipeTransform {
  transform(value: unknown, metadata: ArgumentMetadata) {
    if (metadata.type === 'custom') {
      return value
    }
    return this.hasNull(value, 0) ? this.strip(value, 0) : value
  }

  private hasNull(value: unknown, depth: number): boolean {
    if (depth > MAX_DEPTH) {
      throw new BadRequestException('Payload is nested too deeply')
    }
    if (typeof value === 'string') {return value.includes('\0')}
    if (Array.isArray(value)) {return value.some((v) => this.hasNull(v, depth + 1))}
    if (this.isPlainObject(value)) {
      for (const key of Object.keys(value)) {
        if (key.includes('\0') || this.hasNull(value[key], depth + 1)) {return true}
      }
    }
    return false
  }

  private strip(value: unknown, depth: number): unknown {
    if (typeof value === 'string') {return value.replaceAll('\0', '')}
    if (Array.isArray(value)) {return value.map((v) => this.strip(v, depth + 1))}
    if (this.isPlainObject(value)) {
      const seen = new Set<string>()
      const entries: [string, unknown][] = []
      for (const [k, v] of Object.entries(value)) {
        const key = k.replaceAll('\0', '')
        if ((key !== k && key === '__proto__') || seen.has(key)) {
          throw new BadRequestException('Invalid object key')
        }
        seen.add(key)
        entries.push([key, this.strip(v, depth + 1)])
      }
      return Object.fromEntries(entries)
    }
    return value
  }

  private isPlainObject(v: unknown): v is Record<string, unknown> {
    if (v === null || typeof v !== 'object') {return false}
    const proto = Object.getPrototypeOf(v)
    return proto === Object.prototype || proto === null
  }
}
