import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { ConfirmButton, EditButton } from '@/shared/ui'

import {
  NoteTextAreaSchema,
  type NoteTextArea as NoteTextAreaType,
} from '../model/NoteTextAreaSchema'

import styles from './NoteTextArea.module.scss'
import Counter from './parts/Counter'
import { useState } from 'react'

const NoteTextArea = ({
  placeholder,
  ariaLabel,
  onClick,
}: {
  placeholder: string
  ariaLabel: string
  onClick: (text: string) => void
}) => {
  const [isConfirmed, setIsConfirmed] = useState(false)

  const { register, control, getValues } = useForm<NoteTextAreaType>({
    resolver: zodResolver(NoteTextAreaSchema),
    defaultValues: {
      note: '',
    },
  })

  if (isConfirmed) {
    return (
      <div className={styles.note}>
        <div className={styles.noteText}>{getValues().note}</div>
        <EditButton onClick={() => setIsConfirmed(false)} />
      </div>
    )
  }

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
        <ConfirmButton
          onClick={() => {
            onClick(getValues().note)
            setIsConfirmed(true)
          }}
        />
      </div>
      <Counter control={control} name="note" />
    </>
  )
}

export default NoteTextArea
