import { z } from 'zod'

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),

  EXERCISE_LIBRARY_URL: z.string(),
  EXERCISE_LIBRARY_KEY: z.string(),

  POSTGRES_URL: z
    .url()
    .refine((u) => /^postgres(ql)?:\/\//.test(u), 'Ожидается postgres:// или postgresql://'),

  REDIS_URL: z.url().refine((u) => /^rediss?:\/\//.test(u), 'Ожидается redis:// или rediss://'),

  SESSION_SECRET: z.string(),
  CURSOR_KEY: z.string(),
   
  FRONTEND_URL: z.string(),
})

export type Env = z.infer<typeof envSchema>

export function validateEnv(raw: Record<string, unknown>): Env {
  const result = envSchema.safeParse(raw)
  if (!result.success) {
    const details = result.error.issues.map((i) => `  ${i.path.join('.')}: ${i.message}`).join('\n')
    throw new Error(`Некорректные переменные окружения:\n${details}`)
  }
  return result.data
}
