import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./MovieDetails.css";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);

  useEffect(() => {
    getMovieDetails();
    getTrailer();
  }, [id]);

  const getMovieDetails = async () => {
    const res = await axios.get(
      `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`
    );
    setMovie(res.data);
  };

  const getTrailer = async () => {
    const res = await axios.get(
      `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${API_KEY}`
    );
    const trailer = res.data.results.find(
      (v) => v.type === "Trailer" && v.site === "YouTube"
    );
    setTrailerKey(trailer?.key);
  };

  if (!movie) return <div className="loading">Loading...</div>;

  return (
    <div
      className="movie-details"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
      }}
    >
      {/* 🔥 Dark Overlay */}
      <div className="overlay" />

      <div className="details-container">
        <img
          className="poster"
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />

        <div className="info">
          <h1>{movie.title}</h1>

          <div className="meta">
            <span>⭐ {movie.vote_average.toFixed(1)}</span>
            <span>{movie.release_date}</span>
            <span>{movie.runtime} min</span>
          </div>

          <h3>Overview</h3>
          <p>{movie.overview}</p>

          {trailerKey && (
            <a
              href={`https://www.youtube.com/watch?v=${trailerKey}`}
              target="_blank"
              rel="noreferrer"
              className="trailer-btn"
            >
              ▶ Play Trailer
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
