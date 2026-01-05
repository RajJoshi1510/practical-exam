import * as api from "../api/tmdb";

export const getPopularMovies = () => async (dispatch) => {
  dispatch({ type: "LOADING" });
  try {
    const res = await api.fetchPopular();
    dispatch({ type: "SUCCESS", payload: res.data.results });
  } catch {
    dispatch({ type: "ERROR" });
  }
};

export const getMovieDetails = (id) => async (dispatch) => {
  dispatch({ type: "LOADING" });
  try {
    const res = await api.fetchMovieDetails(id);
    dispatch({ type: "DETAILS", payload: res.data });
  } catch {
    dispatch({ type: "ERROR" });
  }
};

export const searchMovies = (query) => async (dispatch) => {
  dispatch({ type: "LOADING" });
  try {
    const res = await api.searchMovie(query);
    dispatch({ type: "SUCCESS", payload: res.data.results });
  } catch {
    dispatch({ type: "ERROR" });
  }
};
