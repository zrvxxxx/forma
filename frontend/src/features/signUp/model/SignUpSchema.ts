import { z } from "zod"

const SCRIPT_GROUPS: string[][] = [
  ["Latin"],
  ["Cyrillic"],
  ["Greek"],
  ["Arabic"],
  ["Hebrew"],
  ["Armenian"],
  ["Georgian"],
  ["Devanagari"],
  ["Bengali"],
  ["Tamil"],
  ["Thai"],
  ["Hangul"],
  ["Han", "Hiragana", "Katakana"],
]

const LOGIN_REGEXES = SCRIPT_GROUPS.map(
  (group) =>
    new RegExp(
      `^[${group.map((s) => `\\p{scx=${s}}`).join("")}\\p{N}_]+$`,
      "u"
    )
)

export const SignUpSchema = z.object({
  login: z
    .string()
    .min(3, "Логин должен содержать минимум 3 символа")
    .max(32, "Логин должен содержать максимум 32 символа")
    .transform((v) => v.normalize("NFKC"))
    .refine((v) => LOGIN_REGEXES.some((re) => re.test(v)), {
      message:
        "Логин может содержать только буквы одного алфавита, цифры и _ (нельзя смешивать, например, латиницу и кириллицу)",
    }),
  password: z
    .string()
    .min(8, "Пароль должен содержать минимум 8 символов")
    .max(128, "Пароль должен содержать максимум 128 символов"),
})

export type SignUp = z.infer<typeof SignUpSchema>
