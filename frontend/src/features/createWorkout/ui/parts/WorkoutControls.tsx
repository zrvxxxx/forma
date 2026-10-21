import { SwitchButton } from '@/shared/ui'

import styles from './WorkoutControls.module.scss'

const WorkoutControls = ({
  controls,
}: {
  controls: { label: string; isActive: boolean; onClick: () => void }[]
}) => {
  return (
    <div className={styles.workoutControls}>
      {controls.map(({ label, isActive, onClick }) => (
        <div className={styles.toggleRow} key={label}>
          <span className={styles.toggleLabel}>{label}</span>
          <SwitchButton ariaLabel={label} isActive={isActive} onClick={onClick} />
        </div>
      ))}
    </div>
  )
}

export default WorkoutControls
