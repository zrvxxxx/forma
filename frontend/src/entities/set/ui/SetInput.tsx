import { zodResolver } from '@hookform/resolvers/zod'
import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'

import parser from '@/shared/lib/parser'

import { SetInputSchema, type SetInput as SetInputType } from '../model/SetInputSchema'
import type { SetInputProps } from '../model/types'

import Input from './parts/Input'
import ParsedBlock from './parts/ParsedBlock'
import { SetInputContext } from './SetInputContext'

const SetInput = (props: SetInputProps) => {
  const { timeMode = 'base', setIsModalActive, restTime, addSetValues, deleteSet } = props

  const [formState, setFormState] = useState<'input' | 'parsedBlock'>('input')

  const [isClickingButton, setIsClickingButton] = useState(false)

  const isSubmittedRef = useRef(false)

  const {
    register,
    trigger,
    setFocus,
    getValues,
    formState: { errors },
  } = useForm<SetInputType>({
    mode: 'onTouched',
    resolver: zodResolver(SetInputSchema),
    defaultValues: {
      input: '',
    },
  })

  const repetitions = parser(getValues().input).first
  const weight = parser(getValues().input).second

  const confirmSet = async () => {
    if (!isSubmittedRef.current) {
      isSubmittedRef.current = true
    }

    const isValid = await trigger('input')
    if (!isValid) {
      setFocus('input')
    } else {
      addSetValues(repetitions ? Number(repetitions) : null, weight ? Number(weight) : null)
      setFormState('parsedBlock')
    }

    setIsClickingButton(false)
  }

  return (
    <SetInputContext
      value={{
        repetitions,
        weight,
        error: errors.input?.message,
        timeMode,
        restTime,
        state: formState,
        isClickingButton,
        isSubmitted: isSubmittedRef.current,
        register,
        confirmSet,
        setIsClickingButton,
        setFormState,
        setIsModalActive,
        deleteSet,
      }}
    >
      {formState === 'input' ? <Input /> : <ParsedBlock />}
    </SetInputContext>
  )
}

export default SetInput
