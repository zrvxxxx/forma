import { LinkButton } from '@/shared/ui'

import styles from './Header.module.scss'

const Header = ({ title, href }: { title: string; href?: string }) => {
  return (
    <header className={styles.header}>
      <LinkButton href={href} />
      <h1 className={styles.title}>{title}</h1>
    </header>
  )
}

export default Header
