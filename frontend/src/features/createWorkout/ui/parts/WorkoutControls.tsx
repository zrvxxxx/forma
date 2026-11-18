import { useTranslations } from 'next-intl'

import { SwitchButton } from '@/shared/ui'

import styles from './WorkoutControls.module.scss'

const WorkoutControls = ({
  controls,
}: {
  controls: { label: string; isActive: boolean; onClick: () => void }[]
}) => {
  const t = useTranslations('features.createWorkout')

  const translatedControls = controls.map((c, i) => {
    const key = i === 0 ? 'setWorkoutDate' : i === 1 ? 'markForNextWorkout' : 'reviewWorkout'
    return { ...c, label: t(key) }
  })

  return (
    <div className={styles.workoutControls}>
      {translatedControls.map(({ label, isActive, onClick }) => (
        <div className={styles.toggleRow} key={label}>
          <span className={styles.toggleLabel}>{label}</span>
          <SwitchButton ariaLabel={label} isActive={isActive} onClick={onClick} />
        </div>
      ))}
    </div>
  )
}

export default WorkoutControls
