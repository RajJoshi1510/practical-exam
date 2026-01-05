import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getPopularMovies, getTrendingMovies, getPosterUrl } from "../api/tmdb";
import MovieCard from "../components/MovieCard";
import Faq from "../components/Faq";         
import "./Home.css";

const Home = ({ onLogout }) => {
  const [popularMovies, setPopularMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const [popular, trending] = await Promise.all([
          getPopularMovies(),
          getTrendingMovies(),
        ]);
        setPopularMovies(popular);
        setTrendingMovies(trending);
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${searchQuery}`);
    }
  };

  const handleMovieClick = (movieId) => {
    navigate(`/movie/${movieId}`);
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading movies...</p>
      </div>
    );
  }

  return (
    <div className="home-container">
      {/* ================= NAVBAR ================= */}
      <nav className="navbar">
        <div className="nav-brand">
          <h1 className="logo">MOVIEHUB</h1>
        </div>

        <div className="nav-search">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Search for movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-btn">
              <i className="fas fa-search"></i>
            </button>
          </form>
        </div>

        <div className="nav-actions">
          <button className="nav-btn">
            <i className="fas fa-user"></i> Profile
          </button>
          <button className="logout-btn" onClick={onLogout}>
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </nav>

      {/* ================= HERO BANNER ================= */}
      <section className="hero-banner">
        {trendingMovies.length > 0 && (
          <div
            className="hero-backdrop"
            style={{
              backgroundImage: `url(${getPosterUrl(
                trendingMovies[0].backdrop_path,
                "original"
              )})`,
            }}
          >
            <div className="hero-overlay">
              <div className="hero-content">
                <h2>{trendingMovies[0].title}</h2>
                <p>{trendingMovies[0].overview.substring(0, 150)}...</p>
                <div className="hero-buttons">
                  <button className="play-btn">
                    <i className="fas fa-play"></i> Play Now
                  </button>
                  <button className="info-btn">
                    <i className="fas fa-info-circle"></i> More Info
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ================= MOVIES SECTIONS ================= */}
      <main className="main-content">
        {/* Trending */}
        <section className="movies-section">
          <h2 className="section-title">Trending Now</h2>
          <div className="movies-grid">
            {trendingMovies.slice(0, 8).map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onClick={() => handleMovieClick(movie.id)}
              />
            ))}
          </div>
        </section>

        {/* Popular */}
        <section className="movies-section">
          <h2 className="section-title">Popular on MovieHub</h2>
          <div className="movies-grid">
            {popularMovies.slice(0, 8).map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onClick={() => handleMovieClick(movie.id)}
              />
            ))}
          </div>
        </section>

        {/* Continue Watching */}
        <section className="movies-section">
          <h2 className="section-title">Continue Watching</h2>
          <div className="movies-grid">
            {trendingMovies.slice(8, 12).map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onClick={() => handleMovieClick(movie.id)}
              />
            ))}
          </div>
        </section>
      </main>

      {/* ================= FAQ SECTION (NETFLIX STYLE) ================= */}
      <Faq />

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>MOVIEHUB</h3>
            <p>Your ultimate movie streaming destination</p>
          </div>

          <div className="footer-section">
            <h4>Browse</h4>
            <a href="#">Movies</a>
            <a href="#">TV Shows</a>
            <a href="#">New Releases</a>
            <a href="#">Popular</a>
          </div>

          <div className="footer-section">
            <h4>Account</h4>
            <a href="#">Profile</a>
            <a href="#">Settings</a>
            <a href="#">Help Center</a>
          </div>

          <div className="footer-section">
            <h4>Powered by</h4>
            <p>TMDB API</p>
            <p className="copyright">
              © 2024 MOVIEHUB. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
