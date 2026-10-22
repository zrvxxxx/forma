import { zodResolver } from '@hookform/resolvers/zod'
import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'

import { ConfirmButton, EditButton, ErrorIcon } from '@/shared/ui'

import {
  NoteTextAreaSchema,
  type NoteTextArea as NoteTextAreaType,
} from '../model/NoteTextAreaSchema'

import styles from './NoteTextArea.module.scss'
import Counter from './parts/Counter'

const NoteTextArea = ({
  placeholder,
  ariaLabel,
  setText,
}: {
  placeholder: string
  ariaLabel: string
  setText: (text: string) => void
}) => {
  const [isConfirmed, setIsConfirmed] = useState(false)

  const isSubmittedRef = useRef(false)

  const { register, control, getValues, trigger, formState: { errors } } = useForm<NoteTextAreaType>({
    mode: 'onTouched',
    resolver: zodResolver(NoteTextAreaSchema),
    defaultValues: {
      note: '',
    },
  })

  const onClick = async () => {
    if (!isSubmittedRef.current) {
      isSubmittedRef.current = true
    }

    const isValid = await trigger('note')
    if (isValid) {
      setText(getValues().note)
      setIsConfirmed(true)
    }
  }

  const isError = errors.note?.message && isSubmittedRef.current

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
      <div className={`${styles.note} ${isError ? styles.noteError : ''}`}>
        <textarea
          {...register('note')}
          className={styles.noteTextarea}
          placeholder={placeholder}
          aria-label={ariaLabel}
          maxLength={500}
          rows={2}
        />
        {isError ? <ErrorIcon /> : (
          <ConfirmButton
            onClick={onClick}
          />
        )}
      </div>
      <Counter control={control} name="note" />
    </>
  )
}

export default NoteTextArea
