import { BackButton } from '@/shared/ui'

import CreateWorkoutButton from './CreateWorkoutButton'
import styles from './Header.module.scss'

const Header = ({ title }: { title: string }) => {
  return (
    <header className={styles.header}>
      <BackButton />
      <h1 className={styles.title}>{title}</h1>
      <CreateWorkoutButton />
    </header>
  )
}

export default Header
