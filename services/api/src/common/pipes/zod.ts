import { BadRequestException, Body, PipeTransform, Query } from "@nestjs/common";
import { ZodType } from "zod";

export class ZodPipe implements PipeTransform {
  constructor(private readonly schema: ZodType) {}

  transform(value: unknown) {
    const result = this.schema.safeParse(value)

    if (!result.success) {
      throw new BadRequestException({
        statusCode: 400,
        error: 'Bad Request',
        message: 'Validation failed',
        issues: result.error.issues.map((i) => ({
          path: i.path.join('.'),
          message: i.message,
        })),
      })
    }

    return result.data
  }
}

export const ZodBody = (schema: ZodType) => Body(new ZodPipe(schema))
export const ZodQuery = (schema: ZodType) => Query(new ZodPipe(schema))
