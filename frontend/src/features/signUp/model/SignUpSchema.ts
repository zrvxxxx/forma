import { z } from "zod";

export const SignUpSchema = z.object({
  login: z
    .string()
    .min(3, "Логин должен содержать минимум 3 символа")
    .max(32, "Логин должен содержать максимум 32 символа")
    .regex(
      /^[\p{L}\p{N}_]+$/u,
      "Логин может содержать только буквы, цифры и _"
    )
    .transform((v) => v.normalize("NFKC")),
  password: z
    .string()
    .min(8, "Пароль должен содержать минимум 8 символов")
    .max(128, "Пароль должен содержать максимум 128 символов"),
});

export type SignUp = z.infer<typeof SignUpSchema>;
