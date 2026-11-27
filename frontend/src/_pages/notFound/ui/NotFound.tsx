import { Link } from '@/shared/ui'

import styles from './NotFound.module.scss'

const NotFound = () => {
  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.content}>
            <span className={styles.code}>404</span>
            <p className={styles.message}>Страница не найдена</p>
            <Link href="/" text="Вернуться на главную" />
          </div>
        </div>
      </div>
    </main>
  )
}

export default NotFound
