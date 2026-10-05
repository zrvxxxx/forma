import styles from './ThemeSwitch.module.scss'

const ThemeSwitch = () => {
  return (
    <div className={styles.segmented} role="group" aria-label="Theme">
      <button
        type="button"
        className={`${styles.segment} ${styles.segmentActive}`}
        aria-pressed="true"
      >
        Dark
      </button>
      <button type="button" className={styles.segment} aria-pressed="false">
        Light
      </button>
    </div>
  )
}

export default ThemeSwitch
