import axios from "axios";

// ✅ API KEY (ONLY from .env — hardcoded key REMOVED)
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

// ❌ Agar key missing ho to clear warning
if (!TMDB_API_KEY) {
  console.error("❌ TMDB API KEY missing. Check .env file");
}

// ✅ Axios instance (BEST PRACTICE)
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // ⏱ prevent infinite loading
  params: {
    api_key: TMDB_API_KEY,
    language: "en-US",
  },
});

// ================= POPULAR MOVIES =================
export const getPopularMovies = async () => {
  try {
    const res = await api.get("/movie/popular", {
      params: { page: 1 },
    });
    return res.data.results || [];
  } catch (error) {
    console.error("❌ Popular Movies Error:", error.message);
    return [];
  }
};

// ================= TRENDING MOVIES =================
export const getTrendingMovies = async () => {
  try {
    const res = await api.get("/trending/movie/week");
    return res.data.results || [];
  } catch (error) {
    console.error("❌ Trending Movies Error:", error.message);
    return [];
  }
};

// ================= TOP RATED MOVIES =================
export const getTopRatedMovies = async () => {
  try {
    const res = await api.get("/movie/top_rated", {
      params: { page: 1 },
    });
    return res.data.results || [];
  } catch (error) {
    console.error("❌ Top Rated Movies Error:", error.message);
    return [];
  }
};

// ================= MOVIE BY ID =================
export const getMovieById = async (movieId) => {
  try {
    const res = await api.get(`/movie/${movieId}`);
    return res.data;
  } catch (error) {
    console.error("❌ Movie Details Error:", error.message);
    return null;
  }
};

// ================= SEARCH MOVIES =================
export const searchMovies = async (query) => {
  try {
    if (!query?.trim()) return [];

    const res = await api.get("/search/movie", {
      params: {
        query: encodeURIComponent(query), // ✅ FIX
        page: 1,
        include_adult: false,
      },
    });

    return res.data.results || [];
  } catch (error) {
    console.error("❌ Search Movies Error:", error.message);
    return [];
  }
};

// ================= IMAGE HELPERS =================
export const getPosterUrl = (path, size = "w500") =>
  path
    ? `https://image.tmdb.org/t/p/${size}${path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

export const getBackdropUrl = (path, size = "original") =>
  path
    ? `https://image.tmdb.org/t/p/${size}${path}`
    : "https://via.placeholder.com/1920x1080?text=No+Image";
