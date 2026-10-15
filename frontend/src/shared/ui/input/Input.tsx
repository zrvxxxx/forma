import type { FieldValues } from 'react-hook-form'

import styles from './Input.module.scss'
import type { InputProps } from './types'

const Input = <T extends FieldValues>(props: InputProps<T>) => {
  const { id, type, placeholder, autoComplete, register, name } = props

  return (
    <input
      {...register(name)}
      id={id}
      className={styles.input}
      type={type}
      placeholder={placeholder}
      autoComplete={autoComplete}
    />
  )
}

export default Input
