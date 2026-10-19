import ErrorIcon from '../errorIcon/ErrorIcon'

import styles from './ErrorMessage.module.scss'

const ErrorMessage = ({ id, errorMessage }: { id: string; errorMessage: string | undefined }) => {
  if (!errorMessage) {
    return null
  }

  return (
    <p id={id} className={styles.error} role="alert">
      <ErrorIcon />
      <span className={styles.errorText}>{errorMessage}</span>
    </p>
  )
}

export default ErrorMessage
