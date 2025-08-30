import Icon from "@mdi/react";
import { mdiChevronLeft } from "@mdi/js";
import { useRef, useState, useEffect } from "react";

function EmailLogin(props) {
  const buttonRef = useRef();
  const invalidEmailRef = useRef();
  const emailInputRef = useRef();
  let [invalidEmail, setInvalidEmail] = useState(false);
  let [emailInputLength, setEmailInputLength] = useState(0);

  const setButtonStyle = (backgroundColor, cursor) => {
    buttonRef.current.style.backgroundColor = backgroundColor;
    buttonRef.current.style.cursor = cursor;
  };

  const setEmailInputStyle = (display, border) => {
    invalidEmailRef.current.style.display = display;
    emailInputRef.current.style.border = border;
  };

  useEffect(() => {
    if (emailInputLength === 0) {
      setButtonStyle("#cccccc", "default");
      setEmailInputStyle("none", "0.4px solid #9b9b9b");
    } else if (invalidEmail) {
      setButtonStyle("#cccccc", "default");
      setEmailInputStyle("initial", "0.4px solid red");
    } else {
      setButtonStyle("#ff4464", "pointer");
      setEmailInputStyle("none", "0.4px solid #9b9b9b");
    }
  }, [invalidEmail, emailInputLength]);

  const handleChange = (event) => {
    let input = event.target.value;
    setEmailInputLength(input.length);
    let emailRegex =
      /^(?!(.*\.\.|.*@\.|.*\.@|\.|.*,))[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/;
    emailRegex.test(input) ? setInvalidEmail(false) : setInvalidEmail(true);
    console.log(input + " " + invalidEmail);
  };

  return (
    <div className="email_login_container">
      <Icon
        className="back_button"
        path={mdiChevronLeft}
        size={1.2}
        onClick={() => props.changeDisplay(0)}
      />
      <h2 className="login_with_email">Login with Email</h2>
      <p className="email">Email</p>
      <input
        className="email_input"
        type="text"
        onChange={handleChange}
        ref={emailInputRef}
      />
      <p className="invalid_email" ref={invalidEmailRef}>
        Invalid Email
      </p>
      <button ref={buttonRef} className="continue_button">
        Continue
      </button>
    </div>
  );
}

export default EmailLogin;
