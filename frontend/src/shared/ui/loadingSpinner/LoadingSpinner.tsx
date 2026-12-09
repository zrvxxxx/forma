import styles from './LoadingSpinner.module.scss'

interface LoadingSpinnerProps {
  size?: number
}

const LoadingSpinner = ({ size = 28 }: LoadingSpinnerProps) => (
  <span
    className={styles.spinner}
    style={{ width: size, height: size }}
    aria-hidden="true"
  />
)

export default LoadingSpinner
