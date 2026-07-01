import styles from './FormFooter.module.css'

function FormFooter({ onReset }) {
  return (
    <footer className={styles.footer}>
      <button type="button" className={styles.resetButton} onClick={onReset}>
        <svg className={styles.icon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 4v5h5M20 20v-5h-5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 9a8 8 0 0 0-14.5-3M4 15a8 8 0 0 0 14.5 3"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        รีเซ็ต
      </button>
      <button type="submit" className={styles.submitButton}>
        <svg className={styles.icon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        ส่งแบบสำรวจ
      </button>
    </footer>
  )
}

export default FormFooter
