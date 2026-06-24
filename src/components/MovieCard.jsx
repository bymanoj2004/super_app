export default function MovieCard({ movie, onSelect }) {
  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  return (
    <button className="movie-card" type="button" onClick={onSelect}>
      {hasPoster ? <img src={movie.Poster} alt="" /> : <div className="poster-fallback">{movie.Title}</div>}
      <span>{movie.Year}</span>
      <strong>{movie.Title}</strong>
    </button>
  );
}
