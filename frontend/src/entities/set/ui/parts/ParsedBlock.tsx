import { EditIcon, LinkButton } from '@/shared/ui'

import { useSetInputContext } from '../SetInputContext'

import styles from './ParsedBlock.module.scss'
import RestTimer from './RestTimer'

const ParsedBlock = () => {
  const { repetitions, weight, timeMode, setFormState, addSetValues } = useSetInputContext()

  return (
    <div className={styles.setBlock}>
      <div className={styles.set}>
        <span className={styles.setText}>
          {repetitions ? (
            <>
              <span className={styles.setNum}>{repetitions}</span>
              <span className={styles.setLabel}>repetitions</span>
            </>
          ) : null}
          {repetitions && weight ? (
            <span className={styles.setDot} aria-hidden="true">
              ·
            </span>
          ) : null}
          {weight ? (
            <>
              <span className={styles.setNum}>{weight}</span>
              <span className={styles.setLabel}>kg</span>
            </>
          ) : null}
        </span>

        <LinkButton
          onClick={() => {
            addSetValues(Number(repetitions), Number(weight), false)
            setFormState('input')
          }}
          ariaLabel="Edit set"
        >
          <EditIcon />
        </LinkButton>
      </div>

      {timeMode === 'custom' ? <RestTimer /> : null}
    </div>
  )
}

export default ParsedBlock
