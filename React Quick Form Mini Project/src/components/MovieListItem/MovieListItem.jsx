import styles from './MovieListItem.module.css'

function MovieListItem({ movie, name, selectedMovie, onChange }) {
  const inputId = `${name}-${movie.id}`

  return (
    <label className={styles.item} htmlFor={inputId}>
      <input
        id={inputId}
        type="radio"
        name={name}
        value={movie.id}
        checked={selectedMovie === movie.id}
        onChange={onChange}
        className={styles.radio}
      />
      <span className={styles.details}>
        <span className={styles.title}>
          {movie.title} ({movie.year})
        </span>
        <span className={styles.director}>Director: {movie.director}</span>
      </span>
    </label>
  )
}

export default MovieListItem
