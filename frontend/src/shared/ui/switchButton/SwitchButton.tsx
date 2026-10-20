import styles from './SwitchButton.module.scss'

const SwitchButton = ({
  isActive,
  ref,
  ariaLabel,
  onClick,
}: {
  isActive: boolean
  ref?: React.Ref<HTMLButtonElement>
  ariaLabel: string
  onClick: () => void
}) => {
  return (
    <button
      type="button"
      role="switch"
      ref={ref}
      className={`${styles.switch} ${isActive ? styles.switchOn : ''}`}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <span className={styles.switchTrack}>
        <span className={styles.switchThumb} />
      </span>
    </button>
  )
}

export default SwitchButton
