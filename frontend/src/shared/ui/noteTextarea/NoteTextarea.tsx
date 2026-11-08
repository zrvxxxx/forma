'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'

import { ConfirmIcon, LinkButton, ErrorIcon, EditIcon } from '@/shared/ui'

import styles from './NoteTextarea.module.scss'
import Counter from './parts/Counter'
import { NoteTextAreaSchema, type NoteTextArea as NoteTextAreaType } from './schema'

const NoteTextarea = ({
  placeholder,
  ariaLabel,
  setText,
}: {
  placeholder: string
  ariaLabel: string
  setText: (text?: string) => void
}) => {
  const [isConfirmed, setIsConfirmed] = useState(false)

  const isSubmittedRef = useRef(false)

  const {
    register,
    control,
    getValues,
    trigger,
    formState: { errors },
  } = useForm<NoteTextAreaType>({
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
        <LinkButton
          onClick={() => {
            setText()
            setIsConfirmed(false)
          }}
        >
          <EditIcon />
        </LinkButton>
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
        {isError ? (
          <ErrorIcon />
        ) : (
          <LinkButton onClick={onClick}>
            <ConfirmIcon />
          </LinkButton>
        )}
      </div>
      <Counter control={control} name="note" />
    </>
  )
}

export default NoteTextarea
