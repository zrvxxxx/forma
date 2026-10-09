import PlusSvg from '@/shared/ui/plusSvg'

import styles from './AddButton.module.scss'

const AddButton = ({ text, onClick }: { text: string, onClick: () => void }) => {
  return (
      <button type="button" className={styles.addExercise} onClick={onClick}>
        <PlusSvg width={16} height={16} />

        <span>{text}</span>
      </button>
  )
}

export default AddButton
