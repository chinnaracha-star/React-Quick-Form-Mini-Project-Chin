import { useState } from "react";
import { movies } from "./data/movies";
import Header from "./components/Header/Header";
import InputField from "./components/InputField/InputField";
import MovieListItem from "./components/MovieListItem/MovieListItem";
import FormFooter from "./components/FormFooter/FormFooter";
import SurveySuccess from "./components/SurveySuccess/SurveySuccess";
import styles from "./App.module.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedMovie, setSelectedMovie] = useState("");
  const [comments, setComments] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [submissions, setSubmissions] = useState([]);

  function handNameChange(e) {
    setName(e.target.value);
  }

  function handEmailChange(e) {
    setEmail(e.target.value);
  }

  function handMovieChange(e) {
    setSelectedMovie(e.target.value);
  }

  function handCommentsChange(e) {
    setComments(e.target.value);
  }

  function getMovieTitle(movieId) {
    const movie = movies.find((item) => item.id === movieId);
    return movie ? movie.title : movieId;
  }

  function handSubmit(e) {
    e.preventDefault();

    const newSubmission = {
      name,
      email,
      selectedMovie,
      movieTitle: getMovieTitle(selectedMovie),
      comments,
    };

    setSubmittedData(newSubmission);
    setSubmissions([...submissions, newSubmission]);
    setIsSubmitted(true);
  }

  function handReset() {
    setName("");
    setEmail("");
    setSelectedMovie("");
    setComments("");
  }

  function handNewSurvey() {
    handReset();
    setIsSubmitted(false);
    setSubmittedData(null);
  }

  return (
    <main className={styles.page}>
      <article className={styles.card}>
        <Header />

        {isSubmitted && submittedData ? (
          <SurveySuccess
            name={submittedData.name}
            email={submittedData.email}
            movieTitle={submittedData.movieTitle}
            comments={submittedData.comments}
            onNewSurvey={handNewSurvey}
          />
        ) : (
          <form className={styles.form} onSubmit={handSubmit}>
            <InputField
              id="name"
              label="ชื่อ"
              placeholder="กรุณากรอกชื่อของคุณ"
              value={name}
              required
              onChange={handNameChange}
            />

            <InputField
              id="email"
              label="อีเมล"
              type="email"
              placeholder="example@email.com"
              value={email}
              required
              onChange={handEmailChange}
            />

            <fieldset className={styles.movieFieldset}>
              <legend className={styles.movieLegend}>
                เลือกหนังที่คุณชอบ
                <span className={styles.required} aria-hidden="true">
                  {" "}
                  *
                </span>
              </legend>
              <div className={styles.movieList}>
                {movies.map((movie) => (
                  <MovieListItem
                    key={movie.id}
                    movie={movie}
                    name="favoriteMovie"
                    selectedMovie={selectedMovie}
                    onChange={handMovieChange}
                  />
                ))}
              </div>
            </fieldset>

            <InputField
              id="comments"
              label="ความคิดเห็นเกี่ยวกับหนัง"
              placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
              value={comments}
              multiline
              onChange={handCommentsChange}
            />

            <FormFooter onReset={handReset} />
          </form>
        )}
      </article>
    </main>
  );
}

export default App;
