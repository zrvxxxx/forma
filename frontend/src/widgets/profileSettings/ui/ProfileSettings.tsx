'use client'

import { useUser } from '@/app/_providers/UserProvider'

import styles from './ProfileSettings.module.scss'

const ProfileSettings = () => {
  const { user } = useUser()

  return (
    <section className={styles.section} aria-labelledby="profile-section">
      <div className={styles.sectionHead}>
        <h2 id="profile-section" className={styles.sectionTitle}>
          Profile
        </h2>
        <p className={styles.sectionCaption}>Your personal information.</p>
      </div>

      <div className={styles.card}>
        <span className={styles.avatar} aria-hidden="true">
          {user ? user[0].toUpperCase() : ''}
        </span>
        <div className={styles.field}>
          <label className={styles.fieldLabel} htmlFor="profile-name">
            Name
          </label>
          <span className={styles.input}>{user}</span>
        </div>
      </div>
    </section>
  )
}

export default ProfileSettings
