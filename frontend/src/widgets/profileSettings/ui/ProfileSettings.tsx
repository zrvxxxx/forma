'use client'

import { useTranslations } from 'next-intl'

import { useUser } from '@/app/_providers/UserProvider'

import styles from './ProfileSettings.module.scss'

const ProfileSettings = () => {
  const t = useTranslations('widgets.profileSettings')
  const { user } = useUser()

  return (
    <section className={styles.section} aria-labelledby="profile-section">
      <div className={styles.sectionHead}>
        <h2 id="profile-section" className={styles.sectionTitle}>
          {t('title')}
        </h2>
        <p className={styles.sectionCaption}>{t('caption')}</p>
      </div>

      <div className={styles.card}>
        <span className={styles.avatar} aria-hidden="true">
          {user ? user[0]?.toUpperCase() : ''}
        </span>
        <div className={styles.field}>
          <label className={styles.fieldLabel} htmlFor="profile-name">
            {t('name')}
          </label>
          <span className={styles.input}>{user}</span>
        </div>
      </div>
    </section>
  )
}

export default ProfileSettings
