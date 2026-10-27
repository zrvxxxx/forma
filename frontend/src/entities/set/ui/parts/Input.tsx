import { LinkButton, DeleteButton, ErrorIcon, ConfirmIcon } from '@/shared/ui'

import { useSetInputContext } from '../SetInputContext'

import styles from './Input.module.scss'
import RestTimer from './RestTimer'

const Input = () => {
  const {
    error,
    timeMode,
    isClickingButton,
    isSubmitted,
    register,
    deleteSet,
    confirmSet,
    setIsClickingButton,
  } = useSetInputContext()

  const controlBlock = (
    <>
      <DeleteButton ariaLabel="Delete set" onClick={deleteSet} />
      {error && !isClickingButton && isSubmitted ? (
        <ErrorIcon />
      ) : (
        <LinkButton onClick={confirmSet} onMouseDown={() => setIsClickingButton(true)}>
          <ConfirmIcon />
        </LinkButton>
      )}
    </>
  )

  return (
    <div className={styles.setBlock}>
      <div className={`${styles.set} ${error && isSubmitted ? styles.setError : ''}`}>
        <input
          {...register('input')}
          className={styles.setInput}
          type="text"
          placeholder="reps!weight"
          aria-label="New set, repetitions and weight"
          aria-invalid={Boolean(error)}
        />

        {controlBlock}
      </div>

      {timeMode === 'custom' ? <RestTimer /> : null}
    </div>
  )
}

export default Input
