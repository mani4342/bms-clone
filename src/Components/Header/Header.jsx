import { mdiChevronDown } from "@mdi/js";
import { mdiMagnify } from "@mdi/js";
import Icon from "@mdi/react";
import NavBar from "../NavBar";
import "./Header.css";
import { useDispatch } from "react-redux";

function Header() {
  const signInDispatcher = useDispatch();

  const signInToggle = () => {
    signInDispatcher({ type: "SIGN_IN", payload: null });
  };

  return (
    <header className="header">
      <div className="header_container">
        <div className="logo__search_bar">
          <img
            className="logo"
            src="/Images/Logo/logo.png"
            alt="logo"
            width="100 px"
          />
          <div className="search_container">
            <Icon className="search_icon" path={mdiMagnify} size={0.9} />
            <input
              className="search_bar"
              placeholder="Search for Movies, Events, Plays, Sports and Activities"
            />
          </div>
        </div>
        <div className="city__sign_up">
          <p className="city">Hyderabad</p>
          <Icon className="drop_down_icon" path={mdiChevronDown} size={1} />
          <button className="sign_in_button" onClick={() => signInToggle()}>
            Sign in
          </button>
        </div>
      </div>
      <NavBar />
    </header>
  );
}

export default Header;
