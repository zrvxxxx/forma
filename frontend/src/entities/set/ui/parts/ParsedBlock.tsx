import { useTranslations } from 'next-intl'

import { EditIcon, LinkButton } from '@/shared/ui'

import { useSetInputContext } from '../SetInputContext'

import styles from './ParsedBlock.module.scss'
import RestTimer from './RestTimer'

const ParsedBlock = () => {
  const t = useTranslations('entities.set')

  const { repetitions, weight, timeMode, setFormState, addSetValues } = useSetInputContext()

  return (
    <div className={styles.setBlock}>
      <div className={styles.set}>
        <span className={styles.setText}>
          {repetitions ? (
            <>
              <span className={styles.setNum}>{repetitions}</span>
              <span className={styles.setLabel}>{t('repetitions')}</span>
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
              <span className={styles.setLabel}>{t('kg')}</span>
            </>
          ) : null}
        </span>

        <LinkButton
          onClick={() => {
            addSetValues(Number(repetitions), Number(weight), false)
            setFormState('input')
          }}
          ariaLabel={t('editSet')}
        >
          <EditIcon />
        </LinkButton>
      </div>

      {timeMode === 'custom' ? <RestTimer /> : null}
    </div>
  )
}

export default ParsedBlock
