import styles from './Header.module.css'

function Header() {
  return (
    <header className={styles.header}>
      <svg
        className={styles.icon}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M2 8h20M2 16h20M6 4v16M18 4v16" stroke="currentColor" strokeWidth="2" />
      </svg>
      <h1 className={styles.title}>Movie Survey</h1>
    </header>
  )
}

export default Header
