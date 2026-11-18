import { useTranslations } from 'next-intl'

import ThemeSwitch from '@/features/themeSwitch'

import styles from './ThemeSettings.module.scss'

const ThemeSettings = () => {
  const t = useTranslations('widgets.themeSettings')

  return (
    <section className={styles.section} aria-labelledby="theme-section">
      <div className={styles.sectionHead}>
        <h2 id="theme-section" className={styles.sectionTitle}>
          {t('title')}
        </h2>
        <p className={styles.sectionCaption}>{t('caption')}</p>
      </div>

      <div className={styles.card}>
        <div className={styles.row}>
          <div className={styles.rowText}>
            <span className={styles.rowLabel}>{t('appearance')}</span>
            <span className={styles.rowHint}>{t('darkIsDefault')}</span>
          </div>

          <ThemeSwitch />
        </div>
      </div>
    </section>
  )
}

export default ThemeSettings
