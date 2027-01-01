import styles from './Header.module.scss'

const HeaderSkeleton = () => (
  <header className={styles.header} aria-hidden="true">
    <span className={`skeleton ${styles.skeletonBack}`} />
    <span className={`skeleton ${styles.skeletonTitle}`} />
  </header>
)

export default HeaderSkeleton
