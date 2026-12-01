import { z } from 'zod'

import parser from '@/shared/lib/parser'

export const createSetInputSchema = (t: (key: string) => string) =>
  z.object({
    input: z
      .string()
      .min(1)
      .max(25)
      .regex(/^[0-9.]*!?[0-9.]*$/, {
        message: t('onlyDigitsDotsExclamation'),
      })
      .refine((val) => !val.includes('!') || /[0-9]/.test(val), {
        message: t('exclamationNotAlone'),
      })
      .superRefine((val, ctx) => {
        const { first: repsStr, second: weightStr } = parser(val)

        if (repsStr !== '') {
          if (!/^\d+$/.test(repsStr)) {
            ctx.addIssue({
              code: 'custom',
              message: t('invalidRepetitions'),
            })
          } else {
            const reps = Number(repsStr)
            if (reps < 1 || reps > 32767) {
              ctx.addIssue({
                code: 'custom',
                message: t('repetitionsRange'),
              })
            }
          }
        }

        if (weightStr !== '') {
          if (!/^\d+(\.\d{1,2})?$/.test(weightStr)) {
            ctx.addIssue({
              code: 'custom',
              message: t('invalidWeightFormat'),
            })
            return
          }

          const weight = Number(weightStr)
          if (weight < 0 || weight > 99999.99) {
            ctx.addIssue({
              code: 'custom',
              message: t('weightRange'),
            })
          }
        }
      }),
  })


export type SetInput = z.infer<ReturnType<typeof createSetInputSchema>>
