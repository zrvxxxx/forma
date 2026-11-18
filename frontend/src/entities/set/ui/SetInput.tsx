import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { memo, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'

import parser from '@/shared/lib/parser'

import {
  createSetInputSchema,
  type SetInput as SetInputType,
} from '../model/SetInputSchema'
import type { SetInputProps } from '../model/types'

import Input from './parts/Input'
import ParsedBlock from './parts/ParsedBlock'
import { SetInputContext } from './SetInputContext'

const SetInput = (props: SetInputProps) => {
  const {
    index,
    exerciseIndex,
    restTime,
    timeMode = 'base',
    setIsModalActive,
    addSetValues,
    deleteSet,
  } = props

  const t = useTranslations('entities.set')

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
    resolver: zodResolver(createSetInputSchema(t)),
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
      addSetValues(
        repetitions ? Number(repetitions) : null,
        weight ? Number(weight) : null,
        true,
        index,
        exerciseIndex,
      )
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
        addSetValues: (repetitions, weight, confirmed) =>
          addSetValues(repetitions, weight, confirmed, index, exerciseIndex),
        setIsClickingButton,
        setFormState,
        setIsModalActive: () =>
          setIsModalActive({
            time: restTime ?? '',
            exerciseIndex,
            setIndex: index,
          }),
        deleteSet: () => deleteSet(index, exerciseIndex),
      }}
    >
      {formState === 'input' ? <Input /> : <ParsedBlock />}
    </SetInputContext>
  )
}

export default memo(SetInput)
