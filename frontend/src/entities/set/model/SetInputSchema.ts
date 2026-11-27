import z from 'zod'

export const createSetInputSchema = (t: (key: string) => string) =>
  z.object({
    input: z
      .string()
      .min(1)
      .max(25)
      .regex(/^[0-9.]*!?[0-9.]*$/, {
        message: t('onlyDigitsDotsExclamation'),
      })
      .refine((val) => (val.match(/\./g) || []).length <= 2, {
        message: t('maxTwoDots'),
      })
      .refine((val) => !val.includes('!') || /[0-9]/.test(val), {
        message: t('exclamationNotAlone'),
      }),
  })

export type SetInput = z.infer<ReturnType<typeof createSetInputSchema>>
