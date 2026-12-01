'use client'

import { useState } from 'react'

import { LinkButton, ErrorIcon, ConfirmIcon, EditIcon } from '@/shared/ui'

import styles from './WorkoutName.module.scss'

const WorkoutName = () => {
  const [state, setState] = useState(false)
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)

  const controls = !error ? (
    <LinkButton onClick={() => setState(true)}>
      <ConfirmIcon />
    </LinkButton>
  ) : (
    <ErrorIcon />
  )

  return state ? (
    <fieldset className={styles.root}>
      <div className={styles.fields}>
        <span className={styles.value}>{value}</span>
        <div className={styles.confirm}>
          <LinkButton
            onClick={() => {
              setState(false)
              setError(false)
            }}
          >
            <EditIcon />
          </LinkButton>
        </div>
      </div>
    </fieldset>
  ) : (
    <fieldset className={styles.root}>
      <div className={styles.fields}>
        <input
          className={`${styles.input} ${error ? styles.inputError : ''}`}
          type="text"
          placeholder="Название тренировки"
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            setError(false)
          }}
        />
        <div className={styles.confirm}>{controls}</div>
      </div>
    </fieldset>
  )
}

export default WorkoutName
