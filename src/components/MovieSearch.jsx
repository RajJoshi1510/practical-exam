import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useSearchParams } from "react-router-dom";
import "./MovieSearch.css";

const MovieSearch = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
  const BASE_URL = "https://api.themoviedb.org/3";

  const searchMovies = async (searchQuery) => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const res = await axios.get(`${BASE_URL}/search/movie`, {
        params: {
          api_key: API_KEY,
          query: searchQuery,
          language: "en-US",
          include_adult: false,
        },
        timeout: 10000,
      });

      setMovies(res.data.results || []);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch movies 😢");
    } finally {
      setLoading(false);
    }
  };

  // 🔥 URL query OR input change → auto search
  useEffect(() => {
    if (query.length > 2) {
      searchMovies(query);
    }
  }, [query]);

  return (
    <div className="search-page">
      <div className="search-hero">
        <h1>Search Movies</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button onClick={() => searchMovies(query)}>Search</button>
        </div>
      </div>

      {loading && <p className="loading-text">🎬 Loading movies...</p>}
      {error && <p className="error-text">{error}</p>}

      <h3 className="section-title">
        {query ? `Results for "${query}"` : ""}
      </h3>

      <div className="movie-grid">
        {movies.map((movie) => (
          <Link to={`/movie/${movie.id}`} key={movie.id} className="movie-card">
            <img
              src={
                movie.poster_path
                  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                  : "https://via.placeholder.com/300x450?text=No+Image"
              }
              alt={movie.title}
            />
            <div className="movie-overlay">
              <h6>{movie.title}</h6>
              <span>⭐ {movie.vote_average?.toFixed(1)}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MovieSearch;
