import "./styles.css";
import premieres from "../../MockData/Premiere";
import { mdiChevronLeft, mdiChevronRight } from "@mdi/js";
import Icon from "@mdi/react";
import { useRef } from "react";
import { useDispatch } from "react-redux";

function Premiere() {
  let premieresList = Object.values(premieres);
  let listRef = useRef();
  let scrollButtonLeftRef = useRef();
  let scrollButtonRightRef = useRef();
  let scrollDispatcher = useDispatch();

  function handleScroll(scrollAmount, showButtonRef, hideButtonRef) {
    scrollDispatcher({
      type: "PREMIERES",
      payload: scrollAmount,
    });

    listRef.current.scrollLeft = scrollAmount;
    showButtonRef.current.style.display = "block";
    hideButtonRef.current.style.display = "none";
  }

  return (
    <div className="premieres_container">
      <img
        className="premiere_header"
        src="MockData/Images/Premiere/Header/premiere.avif"
        alt="premiere_header"
      />
      <div className="heading_container">
        <h2>Premieres</h2>
        <p>Brand new releases every Friday</p>
      </div>
      <div className="list_container">
        <button
          ref={scrollButtonLeftRef}
          className="scroll_button_left"
          onClick={() =>
            handleScroll(
              -(listRef.current.offsetWidth + 25),
              scrollButtonRightRef,
              scrollButtonLeftRef
            )
          }
        >
          <Icon path={mdiChevronLeft} size={1.5} />
        </button>
        <ul ref={listRef} className="premieres_list">
          {premieresList.map(function (movie) {
            return (
              <li>
                <img
                  className="movie_card"
                  src={movie.image}
                  alt={movie.movieName}
                />
                <p className="movie_name">{movie.movieName}</p>
                <p className="language">{movie.language}</p>
              </li>
            );
          })}
        </ul>
        <button
          ref={scrollButtonRightRef}
          className="scroll_button_right"
          onClick={() =>
            handleScroll(
              listRef.current.offsetWidth + 25,
              scrollButtonLeftRef,
              scrollButtonRightRef
            )
          }
        >
          <Icon path={mdiChevronRight} size={1.5} />
        </button>
      </div>
    </div>
  );
}

export default Premiere;
