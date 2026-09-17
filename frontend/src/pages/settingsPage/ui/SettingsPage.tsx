import styles from './SettingsPage.module.scss'

const SettingsPage = () => {
  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <div className={styles.container}>
        <header className={styles.header}>
          <button type="button" className={styles.iconButton} aria-label="Back">
            <svg
              viewBox="0 0 24 24"
              width={18}
              height={18}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
          </button>
          <h1 className={styles.title}>Settings</h1>
        </header>

        <section className={styles.section} aria-labelledby="profile-section">
          <div className={styles.sectionHead}>
            <h2 id="profile-section" className={styles.sectionTitle}>
              Profile
            </h2>
            <p className={styles.sectionCaption}>Your personal information.</p>
          </div>

          <div className={styles.card}>
            <span className={styles.avatar} aria-hidden="true">
              AV
            </span>
            <div className={styles.field}>
              <label className={styles.fieldLabel} htmlFor="profile-name">
                Name
              </label>
              <input
                id="profile-name"
                className={styles.input}
                type="text"
                defaultValue="Alex"
                placeholder="Your name"
              />
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="theme-section">
          <div className={styles.sectionHead}>
            <h2 id="theme-section" className={styles.sectionTitle}>
              Theme
            </h2>
            <p className={styles.sectionCaption}>
              Switch between light and dark appearance.
            </p>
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
                <button
                  type="button"
                  className={styles.segment}
                  aria-pressed="false"
                >
                  Light
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default SettingsPage