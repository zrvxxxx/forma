import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { ConfirmButton } from '@/shared/ui'

import {
  NoteTextAreaSchema,
  type NoteTextArea as NoteTextAreaType,
} from '../model/NoteTextAreaSchema'

import styles from './NoteTextArea.module.scss'
import Counter from './parts/Counter'

const NoteTextArea = ({
  placeholder,
  ariaLabel,
  onClick,
}: {
  placeholder: string
  ariaLabel: string
  onClick: (text: string) => void
}) => {
  const { register, control, getValues } = useForm<NoteTextAreaType>({
    resolver: zodResolver(NoteTextAreaSchema),
    defaultValues: {
      note: '',
    },
  })

  return (
    <>
      <div className={styles.note}>
        <textarea
          {...register('note')}
          className={styles.noteTextarea}
          placeholder={placeholder}
          aria-label={ariaLabel}
          maxLength={500}
          rows={2}
        />
        <ConfirmButton onClick={() => onClick(getValues().note)} />
      </div>
      <Counter control={control} name="note" />
    </>
  )
}

export default NoteTextArea
