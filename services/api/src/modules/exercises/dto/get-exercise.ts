import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const GetQuerySchema = z.object({
  lang: z.enum(['en', 'ru'], 'неверный параметр языка'),
});

export const GetParamSchema = z.object({
  slug: z.string()
});

export class GetQuery extends createZodDto(GetQuerySchema) {}
export class GetParam extends createZodDto(GetParamSchema) {}
