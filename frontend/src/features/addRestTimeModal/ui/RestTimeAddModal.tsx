import styles from './RestTimeAddModal.module.scss'

const RestTimeAddModal = () => {
  return (
    <div className={styles.modalOverlay} role="presentation">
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
          <button type="button" className={styles.iconButton} aria-label="Close">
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

        <div className={styles.picker}>
          <div className={styles.pickerCol} aria-hidden="true">
            <span className={styles.pickerValue}>02</span>
            <span className={`${styles.pickerValue} ${styles.pickerSelected}`}>03</span>
            <span className={styles.pickerValue}>04</span>
          </div>
          <span className={styles.pickerColon} aria-hidden="true">
            :
          </span>
          <div className={styles.pickerCol} aria-hidden="true">
            <span className={styles.pickerValue}>59</span>
            <span className={`${styles.pickerValue} ${styles.pickerSelected}`}>00</span>
            <span className={styles.pickerValue}>01</span>
          </div>
        </div>

        <div className={styles.pickerUnits} aria-hidden="true">
          <span className={styles.pickerUnit}>Min</span>
          <span className={styles.pickerUnit}>Sec</span>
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