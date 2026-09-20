import styles from './ThemeSettings.module.scss'

const ThemeSettings = () => {
  return (
    <section className={styles.section} aria-labelledby="theme-section">
      <div className={styles.sectionHead}>
        <h2 id="theme-section" className={styles.sectionTitle}>
          Theme
        </h2>
        <p className={styles.sectionCaption}>Switch between light and dark appearance.</p>
      </div>

      <div className={styles.card}>
        <div className={styles.row}>
          <div className={styles.rowText}>
            <span className={styles.rowLabel}>Appearance</span>
            <span className={styles.rowHint}>Dark is the default theme.</span>
          </div>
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
        </div>
      </div>
    </section>
  )
}

export default ThemeSettings
