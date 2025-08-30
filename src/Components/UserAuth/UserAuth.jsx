import MainComponent from "./MainComponent";
import EmailLogin from "./EmailLogin";
import { useState } from "react";
import "./styles.css";

function UserAuth() {
  const [currDisplay, setCurrDisplay] = useState(0);
  const changeDisplay = (val) => {
    setCurrDisplay(val);
  };

  let displayList = [
    <MainComponent changeDisplay={changeDisplay} />,
    <EmailLogin changeDisplay={changeDisplay} />,
  ];

  let display = displayList[currDisplay];

  return (
    <div className="user_auth_container">
      <div className="sub_container">{display}</div>
    </div>
  );
}

export default UserAuth;
