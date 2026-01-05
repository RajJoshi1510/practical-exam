import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getPopularMovies } from "../redux/movieActions";
import { Link } from "react-router-dom";
import "./MovieList.css";

const MovieList = () => {
  const dispatch = useDispatch();
  const { movies, loading, error } = useSelector((state) => state);

  useEffect(() => {
    dispatch(getPopularMovies());
  }, [dispatch]);

  if (loading) return <div className="loading-screen">🎬 Loading Movies...</div>;

  if (error) {
    return (
      <div className="error-box">
        <h3>Failed to load movies</h3>
        <button onClick={() => dispatch(getPopularMovies())}>Retry</button>
      </div>
    );
  }

  return (
    <section className="movie-section">
      <h2 className="section-title">🔥 Trending Now</h2>

      {/* 👇 GRID CONTAINER */}
      <div className="movie-grid">
        {movies.map((movie) => (
          <Link key={movie.id} to={`/movie/${movie.id}`} className="movie-card">
            <img
              src={
                movie.poster_path
                  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                  : "https://via.placeholder.com/500x750"
              }
              alt={movie.title}
            />
          </Link>
        ))}
      </div>
    </section>
  );
};

export default MovieList;
