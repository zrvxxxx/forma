import { z } from "zod";

const timeUnit = z
  .string()
  .regex(/^\d+$/, "Только цифры")
  .refine((v) => Number(v) >= 0 && Number(v) <= 59, {
    message: "Значение должно быть от 0 до 59",
  });

export const RestTimeAddModalSchema = z.object({
  minutes: timeUnit,
  seconds: timeUnit,
});

export type RestTimeAddModal = z.infer<typeof RestTimeAddModalSchema>;
