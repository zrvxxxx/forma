import { useRef } from 'react'

import styles from './RestTimeAddModal.module.scss'

const RestTimeAddModal = ({ setIsModalActive }: { setIsModalActive: () => void }) => {
  const overlayRef = useRef(null)

  return (
    <div 
      className={styles.modalOverlay} 
      role="presentation"
      ref={overlayRef}
      onClick={(e) => {
        if (e.target === overlayRef.current) {
          setIsModalActive(false)
        }
      }}
    >
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="rest-time-title"
      >
        <div className={styles.modalHeader}>
          <h3 id="rest-time-title" className={styles.modalTitle}>
            Rest Time
          </h3>
          <button
            type="button"
            className={styles.iconButton}
            aria-label="Close"
            onClick={() => setIsModalActive(false)}
          >
            <svg
              viewBox="0 0 24 24"
              width={18}
              height={18}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className={styles.timeInputs}>
          <label className={styles.timeField}>
            <input
              type="text"
              inputMode="numeric"
              defaultValue="03"
              maxLength={2}
              aria-label="Minutes"
              className={styles.timeInput}
            />
            <span className={styles.timeUnit}>Min</span>
          </label>
          <span className={styles.timeColon} aria-hidden="true">
            :
          </span>
          <label className={styles.timeField}>
            <input
              type="text"
              inputMode="numeric"
              defaultValue="00"
              maxLength={2}
              aria-label="Seconds"
              className={styles.timeInput}
            />
            <span className={styles.timeUnit}>Sec</span>
          </label>
        </div>

        <div className={styles.modalActions}>
          <button type="button" className={styles.buttonPrimary}>
            Save
          </button>
        </div>
      </div>
    </div>
  )
}

export default RestTimeAddModal
