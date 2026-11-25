import { createZodDto } from 'nestjs-zod'
import { z } from 'zod'

export const LoginSchema = z.object({
  login: z
    .string()
    .min(1)
    .max(50)
    .transform((v) => v.normalize('NFKC')),
  password: z.string().min(1).max(128),
})

export class Login extends createZodDto(LoginSchema) {}
