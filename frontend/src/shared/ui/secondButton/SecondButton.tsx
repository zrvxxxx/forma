import styles from './SecondButton.module.scss'
import type { SecondButtonProps } from './types'

const SecondButton = (props: SecondButtonProps) => {
  const { text, type, width = '', padding = '14px', onClick, children } = props
  return (
    <button
      style={{ width: width, padding: padding }}
      type={type}
      className={styles.secondButton}
      onClick={onClick}
    >
      {children}

      <span>{text}</span>
    </button>
  )
}

export default SecondButton
