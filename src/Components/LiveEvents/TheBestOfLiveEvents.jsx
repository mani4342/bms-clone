import liveEvents from "../../MockData/LiveEvents.js";
import { mdiChevronLeft, mdiChevronRight } from "@mdi/js";
import Icon from "@mdi/react";
import "./styles.css";
import { useDispatch } from "react-redux";
import { useRef } from "react";

function TheBestOfLiveEvents() {
  let liveEventsList = Object.values(liveEvents);

  const dispatch = useDispatch();
  const eventListRef = useRef();
  const scrollRightButtonRef = useRef();
  const scrollLeftButtonRef = useRef();

  function handleScroll(scrollAmount, showButtonRef, hideButtonRef) {
    dispatch({
      type: "LIVE_EVENTS",
      payload: scrollAmount,
    });

    eventListRef.current.scrollLeft = scrollAmount;
    showButtonRef.current.style.display = "block";
    hideButtonRef.current.style.display = "none";
  }

  return (
    <div className="live_events_container">
      <h2 className="live_events_heading">The Best Of Live Events</h2>
      <div className="live_events">
        <button
          ref={scrollLeftButtonRef}
          onClick={() =>
            handleScroll(
              -(eventListRef.current.offsetWidth + 25),
              scrollRightButtonRef,
              scrollLeftButtonRef
            )
          }
          className="scroll_left_button"
        >
          <Icon path={mdiChevronLeft} size={1.5} />
        </button>
        <ul ref={eventListRef}>
          {liveEventsList.map(function (event) {
            return (
              <li className="event_card">
                <img src={event.image} alt={event.eventCategory} width={250} />
              </li>
            );
          })}
        </ul>
        <button
          ref={scrollRightButtonRef}
          onClick={() =>
            handleScroll(
              eventListRef.current.offsetWidth + 25,
              scrollLeftButtonRef,
              scrollRightButtonRef
            )
          }
          className="scroll_right_button"
        >
          <Icon path={mdiChevronRight} size={1.5} />
        </button>
      </div>
    </div>
  );
}

export default TheBestOfLiveEvents;
