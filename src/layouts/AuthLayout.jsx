import React from "react";
import logo from "../assets/logo.svg";
const AuthLayout = ({ children }) => {
  return (
    <div>
      <div className="flex items-center justify-center   shadow-md h-20 my-md">
        <img src={logo} alt="" width={100} height={100} />
        <p className="font-bold text-xl">Chat App</p>
      </div>
      <div>{children}</div>
    </div>
  );
};

export default AuthLayout;
