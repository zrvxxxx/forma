import styles from './CreateWorkoutButton.module.scss'

const CreateWorkoutButton = ({ onClick }: { onClick?: () => void }) => {
  return (
    <button type="button" className={styles.createWorkout} onClick={onClick}>
      <span className={styles.createWorkoutLabel}>Create workout</span>
    </button>
  )
}

export default CreateWorkoutButton
