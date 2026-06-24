import { X } from "lucide-react";
import { fallbackMovieDetails } from "../data/fallbackData.js";

export default function MovieModal({ movie, details, loading, onClose }) {
  if (!movie) return null;
  const data = { ...fallbackMovieDetails, ...details };
  const poster = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <article className="movie-modal" onClick={(event) => event.stopPropagation()}>
        <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="Close movie details"><X size={18} /></button>
        {poster ? <img src={poster} alt="" /> : <div className="poster-fallback large">{movie.Title}</div>}
        <div>
          <p className="eyebrow">{loading ? "Loading details" : data.Genre}</p>
          <h2>{movie.Title}</h2>
          <dl>
            <div><dt>Rated</dt><dd>{data.Rated || data.Rating}</dd></div>
            <div><dt>Runtime</dt><dd>{data.Runtime}</dd></div>
            <div><dt>IMDb</dt><dd>{data.imdbRating || "N/A"}</dd></div>
          </dl>
          <p>{data.Plot}</p>
          <strong>Cast</strong>
          <p>{data.Actors}</p>
        </div>
      </article>
    </div>
  );
}
