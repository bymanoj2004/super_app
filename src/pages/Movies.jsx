import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard.jsx";
import MovieModal from "../components/MovieModal.jsx";
import { fallbackMovies } from "../data/fallbackData.js";
import { fetchMovieDetails, searchMovieByGenre } from "../services/apiServices.js";
import { useStore } from "../store/useStore.js";

export default function Movies() {
  const categories = useStore((state) => state.categories);
  const [movieRows, setMovieRows] = useState({});
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [details, setDetails] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [status, setStatus] = useState("Demo recommendations");

  useEffect(() => {
    const apiKey = import.meta.env.VITE_OMDB_API_KEY;
    const starterRows = categories.reduce((rows, category) => {
      rows[category] = fallbackMovies[category] || fallbackMovies.Drama;
      return rows;
    }, {});
    setMovieRows(starterRows);

    Promise.all(
      categories.map((category) =>
        searchMovieByGenre(category, apiKey)
          .then((movies) => [category, movies.slice(0, 8)])
          .catch(() => [category, starterRows[category]])
      )
    ).then((rows) => {
      const liveRows = Object.fromEntries(rows);
      if (Object.values(liveRows).some((movies) => movies?.length)) {
        setMovieRows(liveRows);
        if (apiKey) setStatus("Live recommendations");
      }
    });
  }, [categories]);

  function openMovie(movie) {
    const apiKey = import.meta.env.VITE_OMDB_API_KEY;
    setSelectedMovie(movie);
    setDetails(null);
    setLoadingDetails(Boolean(apiKey));
    fetchMovieDetails(movie.imdbID, apiKey)
      .then((data) => setDetails(data))
      .catch(() => setDetails(null))
      .finally(() => setLoadingDetails(false));
  }

  return (
    <main className="movies-page app-shell">
      <header className="topbar">
        <div>
          <p>{status}</p>
          <h1>Entertainment Discovery</h1>
        </div>
        <Link className="secondary-button" to="/dashboard"><ArrowLeft size={18} /> Dashboard</Link>
      </header>

      <section className="movie-rows">
        {categories.map((category) => (
          <div className="movie-row" key={category}>
            <h2>{category}</h2>
            <div className="movie-strip">
              {(movieRows[category] || []).map((movie) => (
                <MovieCard key={movie.imdbID || movie.Title} movie={movie} onSelect={() => openMovie(movie)} />
              ))}
            </div>
          </div>
        ))}
      </section>

      <MovieModal movie={selectedMovie} details={details} loading={loadingDetails} onClose={() => setSelectedMovie(null)} />
    </main>
  );
}
