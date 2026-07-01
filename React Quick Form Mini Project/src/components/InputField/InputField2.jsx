import styles from './InputField2.module.css'

function InputField2() {
  return (
    <section className={styles.formFields}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="name">
          ชื่อ
          <span className={styles.required} aria-hidden="true"> *</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          className={styles.input}
          placeholder="กรุณากรอกชื่อของคุณ"
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="email">
          อีเมล
          <span className={styles.required} aria-hidden="true"> *</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className={styles.input}
          placeholder="example@email.com"
        />
      </div>

      <fieldset className={styles.movieFieldset}>
        <legend className={styles.movieLegend}>
          เลือกหนังที่คุณชอบ
          <span className={styles.required} aria-hidden="true"> *</span>
        </legend>
        <div className={styles.movieList}>
          <label className={styles.movieItem} htmlFor="movie-avatar">
            <input
              id="movie-avatar"
              type="radio"
              name="favoriteMovie"
              value="avatar"
              className={styles.radio}
            />
            <span className={styles.movieDetails}>
              <span className={styles.movieTitle}>Avatar (2009)</span>
              <span className={styles.movieDirector}>Director: James Cameron</span>
            </span>
          </label>

          <label className={styles.movieItem} htmlFor="movie-inception">
            <input
              id="movie-inception"
              type="radio"
              name="favoriteMovie"
              value="inception"
              className={styles.radio}
            />
            <span className={styles.movieDetails}>
              <span className={styles.movieTitle}>Inception (2010)</span>
              <span className={styles.movieDirector}>Director: Christopher Nolan</span>
            </span>
          </label>

          <label className={styles.movieItem} htmlFor="movie-interstellar">
            <input
              id="movie-interstellar"
              type="radio"
              name="favoriteMovie"
              value="interstellar"
              className={styles.radio}
            />
            <span className={styles.movieDetails}>
              <span className={styles.movieTitle}>Interstellar (2014)</span>
              <span className={styles.movieDirector}>Director: Christopher Nolan</span>
            </span>
          </label>

          <label className={styles.movieItem} htmlFor="movie-shawshank">
            <input
              id="movie-shawshank"
              type="radio"
              name="favoriteMovie"
              value="shawshank"
              className={styles.radio}
            />
            <span className={styles.movieDetails}>
              <span className={styles.movieTitle}>The Shawshank Redemption (1994)</span>
              <span className={styles.movieDirector}>Director: Frank Darabont</span>
            </span>
          </label>

          <label className={styles.movieItem} htmlFor="movie-pulp-fiction">
            <input
              id="movie-pulp-fiction"
              type="radio"
              name="favoriteMovie"
              value="pulp-fiction"
              className={styles.radio}
            />
            <span className={styles.movieDetails}>
              <span className={styles.movieTitle}>Pulp Fiction (1994)</span>
              <span className={styles.movieDirector}>Director: Quentin Tarantino</span>
            </span>
          </label>

          <label className={styles.movieItem} htmlFor="movie-parasite">
            <input
              id="movie-parasite"
              type="radio"
              name="favoriteMovie"
              value="parasite"
              className={styles.radio}
            />
            <span className={styles.movieDetails}>
              <span className={styles.movieTitle}>Parasite (2019)</span>
              <span className={styles.movieDirector}>Director: Bong Joon-ho</span>
            </span>
          </label>
        </div>
      </fieldset>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="comments">
          ความคิดเห็นเกี่ยวกับหนัง
        </label>
        <textarea
          id="comments"
          name="comments"
          className={styles.textarea}
          placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
          rows={4}
        />
      </div>

      <footer className={styles.footer}>
        <button type="button" className={styles.resetButton}>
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
    </section>
  )
}

export default InputField2
