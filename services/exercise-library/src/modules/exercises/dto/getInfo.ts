import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const GetInfoQuerySchema = z.object({
  lang: z.enum(['en', 'ru']).default('en'),
});

export const GetInfoParamSchema = z.object({
  slug: z.string(),
});

export class GetInfoQuery extends createZodDto(GetInfoQuerySchema) {}
export class GetInfoParam extends createZodDto(GetInfoParamSchema) {}
