import { useState } from "react";
// import { movies } from "./data/movies";
import Header from "./components/Header/Header";
// import InputField2 from "./components/InputField/InputField2";
// import MovieListItem from "./components/MovieListItem/MovieListItem";
// import FormFooter from "./components/FormFooter/FormFooter";
import layoutStyles from "./App2.module.css";
import fieldStyles from "./components/InputField/InputField2.module.css";

function App2() {
  const [sendSurvey, setSendSurvey] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedMovie, setSelectedMovie] = useState("");
  const [comments, setComments] = useState("");

  const handReset = () => {
    setName("");
    setEmail("");
    setSelectedMovie("");
    setComments("");
  };

  const handNameChange = (e) => {
    setName(e.target.value);
  };
  const handEmailChange = (e) => {
    setEmail(e.target.value);
  };
  const handSelectedMovieChange = (e) => {
    setSelectedMovie(e.target.value);
  };
  const handCommentsChange = (e) => {
    setComments(e.target.value);
  };
  const handSubmit = (e) => {
    e.preventDefault();
    setSendSurvey(true);
  };
  const handBackSurvey = (e) => {
    e.preventDefault();
    setSendSurvey(false);
  };
  return (
    <main className={layoutStyles.page}>
      <article className={layoutStyles.card}>
        <form className={layoutStyles.form} onSubmit={handSubmit}>
          <Header />
          {!sendSurvey ? (
            <section className={fieldStyles.formFields}>
              <div className={fieldStyles.field}>
                <label className={fieldStyles.label} htmlFor="name">
                  ชื่อ
                  <span className={fieldStyles.required} aria-hidden="true">
                    {" "}
                    *
                  </span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className={fieldStyles.input}
                  placeholder="กรุณากรอกชื่อของคุณ"
                  value={name}
                  onChange={handNameChange}
                />
              </div>

              <div className={fieldStyles.field}>
                <label className={fieldStyles.label} htmlFor="email">
                  อีเมล
                  <span className={fieldStyles.required} aria-hidden="true">
                    {" "}
                    *
                  </span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={fieldStyles.input}
                  placeholder="example@email.com"
                  value={email}
                  onChange={handEmailChange}
                />
              </div>

              <fieldset className={fieldStyles.movieFieldset}>
                <legend className={fieldStyles.movieLegend}>
                  เลือกหนังที่คุณชอบ
                  <span className={fieldStyles.required} aria-hidden="true">
                    {" "}
                    *
                  </span>
                </legend>
                <div className={fieldStyles.movieList}>
                  <label
                    className={fieldStyles.movieItem}
                    htmlFor="movie-avatar"
                  >
                    <input
                      id="movie-avatar"
                      type="radio"
                      name="favoriteMovie"
                      value="avatar"
                      className={fieldStyles.radio}
                      checked={selectedMovie === "avatar"}
                      onChange={handSelectedMovieChange}
                    />
                    <span className={fieldStyles.movieDetails}>
                      <span className={fieldStyles.movieTitle}>
                        Avatar (2009)
                      </span>
                      <span className={fieldStyles.movieDirector}>
                        Director: James Cameron
                      </span>
                    </span>
                  </label>

                  <label
                    className={fieldStyles.movieItem}
                    htmlFor="movie-inception"
                  >
                    <input
                      id="movie-inception"
                      type="radio"
                      name="favoriteMovie"
                      value="inception"
                      className={fieldStyles.radio}
                      checked={selectedMovie === "inception"}
                      onChange={handSelectedMovieChange}
                    />
                    <span className={fieldStyles.movieDetails}>
                      <span className={fieldStyles.movieTitle}>
                        Inception (2010)
                      </span>
                      <span className={fieldStyles.movieDirector}>
                        Director: Christopher Nolan
                      </span>
                    </span>
                  </label>

                  <label
                    className={fieldStyles.movieItem}
                    htmlFor="movie-interstellar"
                  >
                    <input
                      id="movie-interstellar"
                      type="radio"
                      name="favoriteMovie"
                      value="interstellar"
                      className={fieldStyles.radio}
                      checked={selectedMovie === "interstellar"}
                      onChange={handSelectedMovieChange}
                    />
                    <span className={fieldStyles.movieDetails}>
                      <span className={fieldStyles.movieTitle}>
                        Interstellar (2014)
                      </span>
                      <span className={fieldStyles.movieDirector}>
                        Director: Christopher Nolan
                      </span>
                    </span>
                  </label>

                  <label
                    className={fieldStyles.movieItem}
                    htmlFor="movie-shawshank"
                  >
                    <input
                      id="movie-shawshank"
                      type="radio"
                      name="favoriteMovie"
                      value="shawshank"
                      className={fieldStyles.radio}
                      checked={selectedMovie === "shawshank"}
                      onChange={handSelectedMovieChange}
                    />
                    <span className={fieldStyles.movieDetails}>
                      <span className={fieldStyles.movieTitle}>
                        The Shawshank Redemption (1994)
                      </span>
                      <span className={fieldStyles.movieDirector}>
                        Director: Frank Darabont
                      </span>
                    </span>
                  </label>

                  <label
                    className={fieldStyles.movieItem}
                    htmlFor="movie-pulp-fiction"
                  >
                    <input
                      id="movie-pulp-fiction"
                      type="radio"
                      name="favoriteMovie"
                      value="pulp-fiction"
                      className={fieldStyles.radio}
                      checked={selectedMovie === "pulp-fiction"}
                      onChange={handSelectedMovieChange}
                    />
                    <span className={fieldStyles.movieDetails}>
                      <span className={fieldStyles.movieTitle}>
                        Pulp Fiction (1994)
                      </span>
                      <span className={fieldStyles.movieDirector}>
                        Director: Quentin Tarantino
                      </span>
                    </span>
                  </label>

                  <label
                    className={fieldStyles.movieItem}
                    htmlFor="movie-parasite"
                  >
                    <input
                      id="movie-parasite"
                      type="radio"
                      name="favoriteMovie"
                      value="parasite"
                      className={fieldStyles.radio}
                      checked={selectedMovie === "parasite"}
                      onChange={handSelectedMovieChange}
                    />
                    <span className={fieldStyles.movieDetails}>
                      <span className={fieldStyles.movieTitle}>
                        Parasite (2019)
                      </span>
                      <span className={fieldStyles.movieDirector}>
                        Director: Bong Joon-ho
                      </span>
                    </span>
                  </label>
                </div>
              </fieldset>

              <div className={fieldStyles.field}>
                <label className={fieldStyles.label} htmlFor="comments">
                  ความคิดเห็นเกี่ยวกับหนัง
                </label>
                <textarea
                  id="comments"
                  name="comments"
                  className={fieldStyles.textarea}
                  placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
                  rows={4}
                  value={comments}
                  onChange={handCommentsChange}
                />
              </div>

              <footer className={fieldStyles.footer}>
                <button
                  type="button"
                  className={fieldStyles.resetButton}
                  onClick={handReset}
                >
                  <svg
                    className={fieldStyles.icon}
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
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
                <button type="submit" className={fieldStyles.submitButton}>
                  <svg
                    className={fieldStyles.icon}
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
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
          ) : (
            <section className={layoutStyles.successContent}>
              <article className={layoutStyles.successSummary}>
                <header className={layoutStyles.successHeader}>
                  <svg
                    className={layoutStyles.checkIcon}
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M8 12l3 3 5-6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <p className={layoutStyles.successText}>ส่งแบบสำรวจสำเร็จ!</p>
                </header>

                <dl className={layoutStyles.successDetails}>
                  <div className={layoutStyles.successRow}>
                    <dt className={layoutStyles.successLabel}>ชื่อ:</dt>
                    <dd className={layoutStyles.successValue}>{name}</dd>
                  </div>
                  <div className={layoutStyles.successRow}>
                    <dt className={layoutStyles.successLabel}>อีเมล:</dt>
                    <dd className={layoutStyles.successValue}>{email}</dd>
                  </div>
                  <div className={layoutStyles.successRow}>
                    <dt className={layoutStyles.successLabel}>หนังที่เลือก:</dt>
                    <dd className={layoutStyles.successMovieValue}>
                      {selectedMovie}
                    </dd>
                  </div>
                </dl>

                <hr className={layoutStyles.successDivider} />

                <div className={layoutStyles.commentsSection}>
                  <p className={layoutStyles.commentsLabel}>ความคิดเห็น:</p>
                  <p className={layoutStyles.commentsBox}>{comments || "-"}</p>
                </div>
              </article>

              <button
                type="button"
                className={layoutStyles.newSurveyButton}
                onClick={handBackSurvey}
              >
                <svg
                  className={layoutStyles.newSurveyIcon}
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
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
          )}

          <h1>Chin</h1>
        </form>
      </article>
    </main>
  );
}

export default App2;
