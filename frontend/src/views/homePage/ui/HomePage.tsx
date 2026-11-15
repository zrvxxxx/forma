import HomeNavigation from '@/widgets/homeNavigation'

import styles from './HomePage.module.scss'

const HomePage = () => {
  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <div className={styles.shell}>
        <HomeNavigation />
      </div>
    </main>
  )
}

export default HomePage
