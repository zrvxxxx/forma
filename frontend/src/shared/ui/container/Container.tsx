import styles from './Container.module.scss'

type ContainerProps = {
  children: React.ReactNode
  width?: string
}

const Container = ({ children, width = '620px' }: ContainerProps) => {
  return (
    <div
      className={styles.container}
      style={{ '--container-width': width } as React.CSSProperties}
    >
      {children}
    </div>
  )
}

export default Container