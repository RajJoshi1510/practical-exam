import MovieCard from "./MovieCard";
import "../styles/movieRow.css";

export default function MovieRow({ title, movies }) {
  return (
    <section className="movie-row">
      <h2 className="row-title">{title}</h2>

      <div className="movie-row-list">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
