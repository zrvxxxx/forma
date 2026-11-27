import { useTranslations } from 'next-intl'

import { LinkButton, DeleteButton, ErrorIcon, ConfirmIcon } from '@/shared/ui'

import { useSetInputContext } from '../SetInputContext'

import styles from './Input.module.scss'
import RestTimer from './RestTimer'

const Input = () => {
  const t = useTranslations('entities.set')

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
      <DeleteButton ariaLabel={t('deleteSet')} onClick={deleteSet} />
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
          placeholder={t('repsWeightPlaceholder')}
          aria-label={t('newSetAria')}
          aria-invalid={Boolean(error)}
        />

        {controlBlock}
      </div>

      {timeMode === 'custom' ? <RestTimer /> : null}
    </div>
  )
}

export default Input
