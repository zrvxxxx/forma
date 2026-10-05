import z from 'zod'

export const SetInputSchema = z.object({
  input: z
    .string()
    .min(1)
    .max(25)
    .regex(/^[0-9.]*!?[0-9.]*$/, {
      message: "Строка должна содержать только цифры, точки и максимум один '!'",
    })
    .refine((val) => (val.match(/\./g) || []).length <= 2, {
      message: 'В строке должно быть не более двух точек',
    }),
})

export type SetInput = z.infer<typeof SetInputSchema>
