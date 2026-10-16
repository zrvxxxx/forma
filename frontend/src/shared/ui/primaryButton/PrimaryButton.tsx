import styles from './PrimaryButton.module.scss'
import type { PrimaryButtonProps } from './types'

const PrimaryButton = (props: PrimaryButtonProps) => {
  const { type = 'button', text, width = '', padding = '14px', onClick } = props
  return (
    <button 
      style={{ width: width, padding: padding }} 
      type={type}
      className={styles.primaryButton}
      onClick={onClick}
    >
      <span className={styles.primaryButtonLabel}>{text}</span>
    </button>
  )
}

export default PrimaryButton
