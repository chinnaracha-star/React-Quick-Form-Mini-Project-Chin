import styles from './SurveySuccess.module.css'

function SurveySuccess({ name, email, movieTitle, comments, onNewSurvey }) {
  return (
    <section className={styles.content}>
      <article className={styles.summary}>
        <header className={styles.successHeader}>
          <svg className={styles.checkIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
            <path
              d="M8 12l3 3 5-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className={styles.successText}>ส่งแบบสำรวจสำเร็จ!</p>
        </header>

        <dl className={styles.details}>
          <div className={styles.row}>
            <dt className={styles.label}>ชื่อ:</dt>
            <dd className={styles.value}>{name}</dd>
          </div>
          <div className={styles.row}>
            <dt className={styles.label}>อีเมล:</dt>
            <dd className={styles.value}>{email}</dd>
          </div>
          <div className={styles.row}>
            <dt className={styles.label}>หนังที่เลือก:</dt>
            <dd className={styles.movieValue}>{movieTitle}</dd>
          </div>
        </dl>

        <hr className={styles.divider} />

        <div className={styles.commentsSection}>
          <p className={styles.commentsLabel}>ความคิดเห็น:</p>
          <p className={styles.commentsBox}>{comments || '-'}</p>
        </div>
      </article>

      <button type="button" className={styles.newSurveyButton} onClick={onNewSurvey}>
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
        ทำแบบสำรวจใหม่
      </button>
    </section>
  )
}

export default SurveySuccess
