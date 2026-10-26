import z from 'zod'

export const NoteTextAreaSchema = z.object({
  note: z.string().min(1).max(500),
})

export type NoteTextArea = z.infer<typeof NoteTextAreaSchema>
