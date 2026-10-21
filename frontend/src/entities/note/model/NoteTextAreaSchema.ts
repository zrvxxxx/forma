import z from 'zod'

export const NoteTextAreaSchema = z.object({
  note: z.string().max(500),
})

export type NoteTextArea = z.infer<typeof NoteTextAreaSchema>
