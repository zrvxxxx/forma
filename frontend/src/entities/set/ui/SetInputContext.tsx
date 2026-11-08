import { createContext, useContext } from 'react'
import type { UseFormRegister } from 'react-hook-form'

import type { SetInput } from '../model/SetInputSchema'

type SetInputContextType = {
  register: UseFormRegister<SetInput>
  repetitions: string
  weight: string
  error: string | undefined
  timeMode: string
  state: string
  restTime: string | undefined
  isClickingButton: boolean
  isSubmitted: boolean
  setIsClickingButton: (a: boolean) => void
  setFormState: React.Dispatch<React.SetStateAction<'input' | 'parsedBlock'>>
  setIsModalActive: () => void
  confirmSet: () => void
  addSetValues: (repetitions: number | null, weight: number | null, confirmed: boolean) => void
  deleteSet: () => void
}

export const SetInputContext = createContext<SetInputContextType | undefined>(undefined)

export const useSetInputContext = () => {
  const context = useContext(SetInputContext)

  if (!context) {
    throw new Error('SetInputContext')
  }

  return context
}
