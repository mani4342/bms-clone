import promotions from "../../MockData/Promotions";
import "./styles.css";
import { useEffect, useRef } from "react";
import { mdiChevronLeft, mdiChevronRight } from "@mdi/js";
import Icon from "@mdi/react";
import { useSelector, useDispatch } from "react-redux";
import React from "react";
import classnames from "classnames";

function PromotionBanner() {
  // console.log("inside react component");
  let promotionsList = Object.values(promotions);
  promotionsList.unshift(promotionsList[promotionsList.length - 1]);
  promotionsList.push(promotionsList[1]);
  const scrollDispatcher = useDispatch();
  const promotionsListRef = useRef();
  const imgRef = useRef();
  const promotionNavigatorContainerRef = useRef();
  const currScrollPosition = useSelector((state) => state["scroll"].promotions);
  const scrollAmount =
    imgRef.current === undefined ? 0 : imgRef.current.offsetWidth + 10;

  useEffect(() => {
    let initialScroll = imgRef.current.offsetWidth + 10;
    promotionsListRef.current.scrollLeft = initialScroll;
    scrollDispatcher({
      type: "PROMOTIONS",
      payload: initialScroll,
    });
    let promotionsListSize = promotionsList.length - 2;
    promotionNavigatorContainerRef.current.style.width =
      10 * promotionsListSize + 10 + "px";
  }, [scrollDispatcher, promotionsList.length]);

  const handleScroll = function handleScroll(scrollAmount) {
    let scrollPosition = currScrollPosition + scrollAmount;
    if (scrollPosition / scrollAmount > promotionsList.length - 2)
      scrollPosition = scrollAmount;
    else if (scrollPosition <= 0)
      scrollPosition = (promotionsList.length - 2) * scrollAmount * -1;
    scrollDispatcher({
      type: "PROMOTIONS",
      payload: scrollPosition,
    });

    promotionsListRef.current.scrollLeft = scrollPosition;
  };

  const scrollTo = function scrollTo(mul, scrollAmount) {
    scrollDispatcher({ type: "PROMOTIONS", payload: mul * scrollAmount });
    promotionsListRef.current.scrollLeft = mul * scrollAmount;
  };

  useEffect(() => {
    const timeOutId = setTimeout(() => {
      handleScroll(scrollAmount);
    }, 3000);

    return () => clearTimeout(timeOutId);
  });

  return (
    <div className="promotions_banner_container">
      <button
        className="scroll_left_button"
        onClick={() => handleScroll(-(imgRef.current.offsetWidth + 10))}
      >
        <Icon path={mdiChevronLeft} size={1.5} />
      </button>
      <ul ref={promotionsListRef} className="promotions_list">
        {promotionsList.map((item, index) => {
          return (
            <li className="promotion_item" key={index}>
              <img
                ref={imgRef}
                className="promotion_image"
                src={item.image}
                alt={item.name}
              />
            </li>
          );
        })}
      </ul>
      <button
        className="scroll_right_button"
        onClick={() => handleScroll(imgRef.current.offsetWidth + 10)}
      >
        <Icon path={mdiChevronRight} size={1.5} />
      </button>
      <div
        ref={promotionNavigatorContainerRef}
        className="promotion_items_navigator_container"
      >
        {new Array(promotionsList.length - 2).fill(0).map((_, index) => {
          let isActive =
            currScrollPosition / scrollAmount === index + 1 ? true : false;
          // console.log(isActive, scrollAmount);
          return (
            <span
              onClick={() => scrollTo(index + 1, scrollAmount)}
              className={classnames("promotion_items_navigator", {
                __active: isActive,
              })}
            ></span>
          );
        })}
      </div>
    </div>
  );
}

export default PromotionBanner;
