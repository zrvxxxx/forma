import Header from '@/shared/ui/header'
import ProfileSettings from '@/widgets/profileSettings'
import ThemeSettings from '@/widgets/themeSettings'

import styles from './SettingsPage.module.scss'

const SettingsPage = () => {
  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <div className={styles.container}>
        <Header title='Settings' />

        <ProfileSettings />

        <ThemeSettings />
      </div>
    </main>
  )
}

export default SettingsPage
