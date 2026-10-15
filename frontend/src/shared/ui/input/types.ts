import type { FieldValues, Path, UseFormRegister } from 'react-hook-form'

export interface InputProps<T extends FieldValues> {
  id: string
  type: string
  placeholder: string
  autoComplete?: 'username' | 'current-password' | 'new-password'
  name: Path<T>
  register: UseFormRegister<T>
  errorMessage: string | undefined
}
