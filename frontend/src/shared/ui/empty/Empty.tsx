import styles from './Empty.module.scss'

const Empty = ({ text }: { text: string }) => {
  return (
        <div className={styles.emptyState}>
          <span className={styles.emptyText}>{text}</span>
        </div>
  )
}

export default Empty
