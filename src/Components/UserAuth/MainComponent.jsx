import Icon from "@mdi/react";
import { LuMail } from "react-icons/lu";
import { mdiApple } from "@mdi/js";
import { mdiWindowClose } from "@mdi/js";
import { FcGoogle } from "react-icons/fc";
import Flag from "react-world-flags";
import { useRef, useEffect, useState } from "react";
import { useDispatch } from "react-redux";

function MainComponent(props) {
  const signInToggleDispatcher = useDispatch();
  const buttonRef = useRef();
  let [inputCount, setInputCount] = useState(0);

  useEffect(() => {
    if (inputCount === 10) {
      buttonRef.current.style.backgroundColor = "#ff4464";
      buttonRef.current.style.cursor = "pointer";
    } else {
      buttonRef.current.style.backgroundColor = "#cccccc";
      buttonRef.current.style.cursor = "default";
    }
  }, [inputCount]);

  const handleInput = (event) => {
    event.target.value = event.target.value.replace(/[^0-9]/g, "");
    setInputCount(event.target.value.length);
  };

  const closeWindow = () => {
    signInToggleDispatcher({ type: "CLOSE", payload: null });
  };

  return (
    <>
      <Icon
        className="window_close"
        path={mdiWindowClose}
        size={1}
        onClick={() => closeWindow()}
      />
      <p className="get_started">Get Started</p>
      <div className="auth_options_container">
        <div className="auth_options_sub_container">
          <div className="google_login">
            <FcGoogle className="google_icon" size={22} />
            <p>Continue with Google</p>
          </div>
          <div className="email_login" onClick={() => props.changeDisplay(1)}>
            <LuMail className="email_icon" size={22} />
            <p>Continue with Email</p>
          </div>
          <div className="apple_login">
            <Icon className="apple_icon" path={mdiApple} size={0.9} />
            <p>Continue with Apple</p>
          </div>
        </div>
      </div>
      <p className="or_container">OR</p>
      <div className="phone_auth">
        <Flag className="country_flag" code="ind" height="12" />
        <p className="country_code">+91</p>
        <input
          className="phone_input"
          type="tel"
          maxLength={10}
          onInput={handleInput}
          onFocus={() => {
            buttonRef.current.style.display = "initial";
          }}
          onBlur={() => {
            if (inputCount === 0) {
              buttonRef.current.style.display = "none";
            }
          }}
          placeholder="Continue with phone number"
        />
      </div>
      <button ref={buttonRef} className="continue_button">
        Continue
      </button>
    </>
  );
}

export default MainComponent;
