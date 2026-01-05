import React from 'react'
import { getPosterUrl } from '../api/tmdb'
import './MovieCard.css'

const MovieCard = ({ movie, onClick }) => {
  return (
    <div className="movie-card" onClick={onClick}>
      <div className="movie-poster">
        <img 
          src={getPosterUrl(movie.poster_path, 'w342')} 
          alt={movie.title}
          className="poster-img"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/342x513?text=No+Image'
          }}
        />
        <div className="movie-rating">
          <span className="rating-star">★</span>
          {movie.vote_average.toFixed(1)}
        </div>
        <div className="movie-overlay">
          <button className="play-overlay-btn">
            <i className="fas fa-play"></i>
          </button>
        </div>
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-year">
          {movie.release_date ? movie.release_date.substring(0, 4) : 'N/A'}
        </p>
      </div>
    </div>
  )
}

export default MovieCard