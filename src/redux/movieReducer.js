const initialState = {
  movies: [],
  movie: null,
  loading: false,
  error: false,
};

export default function movieReducer(state = initialState, action) {
  switch (action.type) {
    case "LOADING":
      return { ...state, loading: true };
    case "SUCCESS":
      return { ...state, loading: false, movies: action.payload };
    case "DETAILS":
      return { ...state, loading: false, movie: action.payload };
    case "ERROR":
      return { ...state, loading: false, error: true };
    default:
      return state;
  }
}
