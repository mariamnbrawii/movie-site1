import { NavLink } from "react-router";

function GenresNav({ movies }) {
  const firstMovies = movies.filter((movie, index) =>
    movies.findIndex(m => m.genre === movie.genre) === index
  );

  const genres = firstMovies.map(movie => movie.genre);

  return (
    <nav className="genres-nav">
      {genres.map(genre => (
        <NavLink
          key={genre}
          className="btn"
          to={`/genres/${genre}`}
        >
          {genre}
        </NavLink>
      ))}
    </nav>
  );
}

export default GenresNav;