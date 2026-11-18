import { useTranslations } from 'next-intl'

import { LocaleChange } from '@/features/changeLocale'

import styles from './LocaleSettings.module.scss'

const LocaleSettings = () => {
  const t = useTranslations('widgets.changeLocale')

  return (
    <section className={styles.section} aria-labelledby="language-section">
      <div className={styles.sectionHead}>
        <h2 id="language-section" className={styles.sectionTitle}>
          {t('title')}
        </h2>
        <p className={styles.sectionCaption}>{t('caption')}</p>
      </div>

      <div className={styles.card}>
        <div className={styles.row}>
          <label htmlFor="language-select" className={styles.label}>
            {t('language')}
          </label>
          <LocaleChange />
        </div>
      </div>
    </section>
  )
}

export default LocaleSettings
