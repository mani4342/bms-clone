import { useRef } from "react";
import { mdiChevronRight, mdiChevronLeft } from "@mdi/js";
import Icon from "@mdi/react";
import "./styles.css";
import movies from "../../MockData/RecommendedMovies";
import { useDispatch } from "react-redux";

function RecommendedMovies() {
  const moviesList = Object.values(movies);

  const moviesListRef = useRef();
  const buttonRightRef = useRef();
  const buttonLeftRef = useRef();
  const scrollDispatcher = useDispatch();

  function handleScroll(scrollAmount, showButtonRef, hideButtonRef) {
    scrollDispatcher({ type: "RECOMMENDED_MOVIES", payload: scrollAmount });

    moviesListRef.current.scrollLeft = scrollAmount;
    showButtonRef.current.style.display = "block";
    hideButtonRef.current.style.display = "none";
  }

  return (
    <div className="recommended_movies_container">
      <h2>Recommended Movies</h2>
      <div className="recommended_movies">
        <button
          ref={buttonLeftRef}
          className="scroll_left_button"
          onClick={() =>
            handleScroll(
              -(moviesListRef.current.offsetWidth + 25),
              buttonRightRef,
              buttonLeftRef
            )
          }
        >
          <Icon className="scroll_left_icon" path={mdiChevronLeft} size={1.5} />
        </button>
        <ul ref={moviesListRef}>
          {moviesList.map(function (movie) {
            return (
              <li className="movie_card">
                <img
                  className="movie_image"
                  src={movie.image}
                  alt={movie.movieName}
                />
                <p className="movie_name">{movie.movieName}</p>
                <p className="genre">{movie.genre}</p>
              </li>
            );
          })}
        </ul>
        <button
          ref={buttonRightRef}
          className="scroll_right_button"
          onClick={() =>
            handleScroll(
              moviesListRef.current.offsetWidth + 25,
              buttonLeftRef,
              buttonRightRef
            )
          }
        >
          <Icon
            className="scroll_right_icon"
            path={mdiChevronRight}
            size={1.5}
          />
        </button>
      </div>
    </div>
  );
}

export default RecommendedMovies;
